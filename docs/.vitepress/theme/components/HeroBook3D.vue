<template>
  <div
    ref="stageRef"
    class="ml-book-stage"
    :class="{ dragging: isDragging }"
    role="img"
    aria-label="Интерактивная 3D-книга Minecraft — потяните, чтобы повернуть"
    title="Потяните, чтобы покрутить — книга плавно вернётся"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerUp"
    @dblclick="resetNow"
  >
    <canvas
      v-show="!useFallback"
      ref="canvasRef"
      class="ml-book-canvas"
    ></canvas>
    <img
      v-if="useFallback"
      :src="fallbackSrc"
      alt="MineLacs Wiki"
      class="ml-book-fallback"
      draggable="false"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { withBase } from 'vitepress'

const GRID = 16
const HALF_T = 0.78 // half-thickness in voxel units (total = 1.56)
const BASE_PITCH = -8
const START_YAW = -16
const IDLE_SPIN_DEG_PER_SEC = 16
const RETURN_DELAY_MS = 1000
const COAST_STOP_SPEED = 4 // deg/sec

const stageRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const isDragging = ref(false)
const useFallback = ref(false)
const fallbackSrc = withBase('/wikihomepagelogo.png')

let gl: WebGLRenderingContext | null = null
let program: WebGLProgram | null = null
let vertexBuffer: WebGLBuffer | null = null
let vertexCount = 0
let uMvpLoc: WebGLUniformLocation | null = null
let uModelRotLoc: WebGLUniformLocation | null = null

type MotionMode = 'idle' | 'dragging' | 'coasting' | 'holding' | 'returning'

let mode: MotionMode = 'idle'
let idleYaw = START_YAW
let userYaw = 0
let userPitch = 0
let velYaw = 0
let velPitch = 0
let dragVelYaw = 0
let dragVelPitch = 0
let holdUntil = 0
let lastPx = 0
let lastPy = 0
let lastMoveTime = 0
let activePointerId: number | null = null
let rafId: number | null = null
let lastTime = 0
let disposed = false

let canvasCssW = 320
let canvasCssH = 320

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v))
}

function wrapDeg(deg: number): number {
  let d = ((deg + 180) % 360 + 360) % 360 - 180
  return d
}

function compileShader(context: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = context.createShader(type)
  if (!shader) return null
  context.shaderSource(shader, source)
  context.compileShader(shader)
  if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) {
    context.deleteShader(shader)
    return null
  }
  return shader
}

function createProgram(context: WebGLRenderingContext): WebGLProgram | null {
  const vsSource = `
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec3 aColor;

    uniform mat4 uMvp;
    uniform mat3 uNormalMat;

    varying vec3 vColor;
    varying vec3 vNormal;

    void main() {
      gl_Position = uMvp * vec4(aPos, 1.0);
      vNormal = normalize(uNormalMat * aNormal);
      vColor = aColor;
    }
  `

  const fsSource = `
    precision mediump float;

    varying vec3 vColor;
    varying vec3 vNormal;

    void main() {
      vec3 n = normalize(vNormal);
      vec3 keyDir = normalize(vec3(0.42, 0.68, 0.78));
      vec3 fillDir = normalize(vec3(-0.65, -0.25, -0.55));
      vec3 rimDir = normalize(vec3(-0.35, 0.65, -0.7));

      float keyLight = max(dot(n, keyDir), 0.0);
      float fillLight = max(dot(n, fillDir), 0.0);
      float rimLight = max(dot(n, rimDir), 0.0);

      // Subtle Minecraft-style shading: keeps front bright & back clearly readable
      vec3 ambient = vec3(0.60, 0.57, 0.54);
      vec3 warmKey = vec3(1.00, 0.95, 0.86) * keyLight * 0.44;
      vec3 coolFill = vec3(0.85, 0.80, 0.74) * fillLight * 0.24;
      vec3 goldRim = vec3(1.00, 0.72, 0.28) * rimLight * 0.20;

      vec3 lit = vColor * (ambient + warmKey + coolFill) + vColor * goldRim;
      gl_FragColor = vec4(min(lit, vec3(1.0)), 1.0);
    }
  `

  const vs = compileShader(context, context.VERTEX_SHADER, vsSource)
  const fs = compileShader(context, context.FRAGMENT_SHADER, fsSource)
  if (!vs || !fs) return null

  const prog = context.createProgram()
  if (!prog) return null
  context.attachShader(prog, vs)
  context.attachShader(prog, fs)
  context.linkProgram(prog)

  context.deleteShader(vs)
  context.deleteShader(fs)

  if (!context.getProgramParameter(prog, context.LINK_STATUS)) {
    context.deleteProgram(prog)
    return null
  }
  return prog
}

function buildVoxelMesh(img: HTMLImageElement): Float32Array | null {
  const srcCanvas = document.createElement('canvas')
  srcCanvas.width = img.naturalWidth
  srcCanvas.height = img.naturalHeight
  const sctx = srcCanvas.getContext('2d', { willReadFrequently: true })
  if (!sctx) return null
  sctx.drawImage(img, 0, 0)

  const stepX = img.naturalWidth / GRID
  const stepY = img.naturalHeight / GRID
  const pixels: ([number, number, number] | null)[][] = []

  for (let gy = 0; gy < GRID; gy++) {
    const row: ([number, number, number] | null)[] = []
    for (let gx = 0; gx < GRID; gx++) {
      const sx = Math.floor((gx + 0.5) * stepX)
      const sy = Math.floor((gy + 0.5) * stepY)
      const d = sctx.getImageData(sx, sy, 1, 1).data
      if (d[3] >= 128) {
        row.push([d[0] / 255, d[1] / 255, d[2] / 255])
      } else {
        row.push(null)
      }
    }
    pixels.push(row)
  }

  const isSolid = (gx: number, gy: number) =>
    gx >= 0 && gx < GRID && gy >= 0 && gy < GRID && pixels[gy][gx] !== null

  const data: number[] = []
  const pushQuad = (
    p0: [number, number, number],
    p1: [number, number, number],
    p2: [number, number, number],
    p3: [number, number, number],
    n: [number, number, number],
    c: [number, number, number],
  ) => {
    const verts = [p0, p1, p2, p0, p2, p3]
    for (const v of verts) {
      data.push(v[0], v[1], v[2], n[0], n[1], n[2], c[0], c[1], c[2])
    }
  }

  const z0 = -HALF_T
  const z1 = HALF_T

  for (let gy = 0; gy < GRID; gy++) {
    for (let gx = 0; gx < GRID; gx++) {
      const c = pixels[gy][gx]
      if (!c) continue

      const x0 = gx - GRID / 2
      const x1 = gx + 1 - GRID / 2
      // Flip image Y into right-handed 3D (+Y up)
      const y0 = GRID / 2 - (gy + 1)
      const y1 = GRID / 2 - gy

      // Front (+Z)
      pushQuad(
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
        [0, 0, 1],
        c,
      )

      // Back (-Z)
      pushQuad(
        [x1, y0, z0],
        [x0, y0, z0],
        [x0, y1, z0],
        [x1, y1, z0],
        [0, 0, -1],
        c,
      )

      // Top (+Y)
      if (!isSolid(gx, gy - 1)) {
        pushQuad(
          [x0, y1, z1],
          [x1, y1, z1],
          [x1, y1, z0],
          [x0, y1, z0],
          [0, 1, 0],
          c,
        )
      }

      // Bottom (-Y)
      if (!isSolid(gx, gy + 1)) {
        pushQuad(
          [x0, y0, z0],
          [x1, y0, z0],
          [x1, y0, z1],
          [x0, y0, z1],
          [0, -1, 0],
          c,
        )
      }

      // Left (-X)
      if (!isSolid(gx - 1, gy)) {
        pushQuad(
          [x0, y0, z0],
          [x0, y0, z1],
          [x0, y1, z1],
          [x0, y1, z0],
          [-1, 0, 0],
          c,
        )
      }

      // Right (+X)
      if (!isSolid(gx + 1, gy)) {
        pushQuad(
          [x1, y0, z1],
          [x1, y0, z0],
          [x1, y1, z0],
          [x1, y1, z1],
          [1, 0, 0],
          c,
        )
      }
    }
  }

  return new Float32Array(data)
}

function mulMat4(a: Float32Array, b: Float32Array): Float32Array {
  const out = new Float32Array(16)
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[0 * 4 + row] * b[col * 4 + 0] +
        a[1 * 4 + row] * b[col * 4 + 1] +
        a[2 * 4 + row] * b[col * 4 + 2] +
        a[3 * 4 + row] * b[col * 4 + 3]
    }
  }
  return out
}

function makePerspective(fovRad: number, aspect: number, near: number, far: number): Float32Array {
  const f = 1 / Math.tan(fovRad / 2)
  const nf = 1 / (near - far)
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ])
}

function makeRotationXY(rxDeg: number, ryDeg: number): { mat4: Float32Array; mat3: Float32Array } {
  const rx = (rxDeg * Math.PI) / 180
  const ry = (ryDeg * Math.PI) / 180
  const cx = Math.cos(rx), sx = Math.sin(rx)
  const cy = Math.cos(ry), sy = Math.sin(ry)

  // R = Rx * Ry (column-major)
  const m00 = cy
  const m01 = 0
  const m02 = sy

  const m10 = sx * sy
  const m11 = cx
  const m12 = -sx * cy

  const m20 = -cx * sy
  const m21 = sx
  const m22 = cx * cy

  return {
    mat4: new Float32Array([
      m00, m10, m20, 0,
      m01, m11, m21, 0,
      m02, m12, m22, 0,
      0, 0, 0, 1,
    ]),
    mat3: new Float32Array([
      m00, m10, m20,
      m01, m11, m21,
      m02, m12, m22,
    ]),
  }
}

function makeTranslation(tx: number, ty: number, tz: number): Float32Array {
  return new Float32Array([
    1, 0, 0, 0,
    0, 1, 0, 0,
    0, 0, 1, 0,
    tx, ty, tz, 1,
  ])
}

function resizeCanvas() {
  const canvas = canvasRef.value
  const stage = stageRef.value
  if (!canvas || !stage || !gl) return

  const rect = stage.getBoundingClientRect()
  canvasCssW = Math.max(120, Math.round(rect.width || 320))
  canvasCssH = Math.max(120, Math.round(rect.height || 320))
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const targetW = Math.round(canvasCssW * dpr)
  const targetH = Math.round(canvasCssH * dpr)

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW
    canvas.height = targetH
  }
  gl.viewport(0, 0, targetW, targetH)
}

function drawFrame() {
  if (!gl || !program || !vertexBuffer || vertexCount === 0) return

  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

  const aspect = canvasCssW / canvasCssH
  const proj = makePerspective((36 * Math.PI) / 180, aspect, 1, 120)
  const trans = makeTranslation(0, 0, -35)
  const { mat4: rot4, mat3: rot3 } = makeRotationXY(
    BASE_PITCH + userPitch,
    idleYaw + userYaw,
  )
  const mvp = mulMat4(proj, mulMat4(trans, rot4))

  gl.useProgram(program)
  gl.uniformMatrix4fv(uMvpLoc, false, mvp)
  gl.uniformMatrix3fv(uModelRotLoc, false, rot3)
  gl.drawArrays(gl.TRIANGLES, 0, vertexCount)
}

function onPointerDown(e: PointerEvent) {
  if (useFallback.value) return
  isDragging.value = true
  mode = 'dragging'
  activePointerId = e.pointerId
  lastPx = e.clientX
  lastPy = e.clientY
  lastMoveTime = performance.now()
  velYaw = 0
  velPitch = 0
  dragVelYaw = 0
  dragVelPitch = 0
  stageRef.value?.setPointerCapture(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (!isDragging.value || e.pointerId !== activePointerId) return
  const now = performance.now()
  const dx = e.clientX - lastPx
  const dy = e.clientY - lastPy
  const moveDt = Math.max(0.008, Math.min(0.05, (now - lastMoveTime) / 1000))
  lastPx = e.clientX
  lastPy = e.clientY
  lastMoveTime = now

  const sensitivity = 0.65
  const dYaw = dx * sensitivity
  const dPitch = dy * sensitivity
  userYaw += dYaw
  userPitch = clamp(userPitch + dPitch, -72, 72)

  // Smoothly estimate release velocity in deg/sec
  dragVelYaw = dragVelYaw * 0.4 + (dYaw / moveDt) * 0.6
  dragVelPitch = dragVelPitch * 0.4 + (dPitch / moveDt) * 0.6
}

function onPointerUp(e: PointerEvent) {
  if (e.pointerId !== activePointerId) return
  isDragging.value = false
  activePointerId = null

  const stale = performance.now() - lastMoveTime > 90
  velYaw = stale ? 0 : clamp(dragVelYaw, -420, 420)
  velPitch = stale ? 0 : clamp(dragVelPitch, -300, 300)

  if (Math.hypot(velYaw, velPitch) >= COAST_STOP_SPEED) {
    mode = 'coasting'
  } else {
    velYaw = 0
    velPitch = 0
    mode = 'holding'
    holdUntil = performance.now() + RETURN_DELAY_MS
  }
}

function resetNow() {
  userYaw = wrapDeg(userYaw)
  velYaw = 0
  velPitch = 0
  mode = 'returning'
}

function tick(now: number) {
  if (disposed) return
  if (!lastTime) lastTime = now
  const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
  lastTime = now

  if (mode === 'idle') {
    idleYaw += IDLE_SPIN_DEG_PER_SEC * dtSec
    if (idleYaw > 360 || idleYaw < -360) {
      idleYaw = idleYaw % 360
    }
  } else if (mode === 'coasting') {
    userYaw += velYaw * dtSec
    userPitch += velPitch * dtSec
    if (userPitch > 72 || userPitch < -72) {
      userPitch = clamp(userPitch, -72, 72)
      velPitch = 0
    }

    const decay = Math.exp(-4.8 * dtSec)
    velYaw *= decay
    velPitch *= decay

    if (Math.hypot(velYaw, velPitch) < COAST_STOP_SPEED) {
      velYaw = 0
      velPitch = 0
      mode = 'holding'
      holdUntil = now + RETURN_DELAY_MS
    }
  } else if (mode === 'holding') {
    if (now >= holdUntil) {
      userYaw = wrapDeg(userYaw)
      velYaw = 0
      velPitch = 0
      mode = 'returning'
    }
  } else if (mode === 'returning') {
    const omega = 5.2
    const zeta = 0.88
    const accYaw = -omega * omega * userYaw - 2 * zeta * omega * velYaw
    const accPitch = -omega * omega * userPitch - 2 * zeta * omega * velPitch

    velYaw += accYaw * dtSec
    velPitch += accPitch * dtSec
    userYaw += velYaw * dtSec
    userPitch += velPitch * dtSec

    if (
      Math.abs(userYaw) < 0.05 &&
      Math.abs(velYaw) < 0.1 &&
      Math.abs(userPitch) < 0.05 &&
      Math.abs(velPitch) < 0.1
    ) {
      userYaw = 0
      userPitch = 0
      velYaw = 0
      velPitch = 0
      mode = 'idle'
    }
  }

  drawFrame()
  rafId = requestAnimationFrame(tick)
}

function initWebGL() {
  const canvas = canvasRef.value
  if (!canvas) {
    useFallback.value = true
    return
  }

  const context = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    premultipliedAlpha: true,
    depth: true,
  })
  if (!context) {
    useFallback.value = true
    return
  }

  const prog = createProgram(context)
  if (!prog) {
    useFallback.value = true
    return
  }

  gl = context
  program = prog
  uMvpLoc = gl.getUniformLocation(program, 'uMvp')
  uModelRotLoc = gl.getUniformLocation(program, 'uNormalMat')

  gl.enable(gl.DEPTH_TEST)
  gl.depthFunc(gl.LEQUAL)
  gl.enable(gl.CULL_FACE)
  gl.cullFace(gl.BACK)

  resizeCanvas()

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    useFallback.value = true
  })

  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    if (disposed || !gl || !program) return
    const mesh = buildVoxelMesh(img)
    if (!mesh || mesh.length === 0) {
      useFallback.value = true
      return
    }

    vertexBuffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer)
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW)

    const stride = 9 * 4 // 3 pos + 3 normal + 3 color floats
    const aPos = gl.getAttribLocation(program, 'aPos')
    const aNormal = gl.getAttribLocation(program, 'aNormal')
    const aColor = gl.getAttribLocation(program, 'aColor')

    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0)
    gl.enableVertexAttribArray(aNormal)
    gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, stride, 3 * 4)
    gl.enableVertexAttribArray(aColor)
    gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, stride, 6 * 4)

    vertexCount = mesh.length / 9
    lastTime = performance.now()
    drawFrame()
    rafId = requestAnimationFrame(tick)
  }
  img.onerror = () => {
    useFallback.value = true
  }
  img.src = fallbackSrc
}

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  initWebGL()
  if (stageRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => resizeCanvas())
    resizeObserver.observe(stageRef.value)
  }
  window.addEventListener('resize', resizeCanvas)
})

onUnmounted(() => {
  disposed = true
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
  resizeObserver?.disconnect()
  window.removeEventListener('resize', resizeCanvas)
  if (gl) {
    if (vertexBuffer) gl.deleteBuffer(vertexBuffer)
    if (program) gl.deleteProgram(program)
    gl = null
    program = null
    vertexBuffer = null
  }
})
</script>

<style scoped>
.ml-book-stage {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 340px;
  height: 340px;
  margin: 0;
  cursor: grab;
  user-select: none;
  touch-action: none;
  -webkit-user-select: none;
}

.ml-book-stage.dragging {
  cursor: grabbing;
}

.ml-book-canvas {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.ml-book-fallback {
  width: 240px;
  height: 240px;
  image-rendering: pixelated;
  pointer-events: none;
}

@media (max-width: 639px) {
  .ml-book-stage {
    width: 240px;
    height: 240px;
  }
  .ml-book-fallback {
    width: 192px;
    height: 192px;
  }
}
</style>
