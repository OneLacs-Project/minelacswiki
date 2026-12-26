<template>
  <div :class="['block-card-container', size]">
    <template v-for="(card, index) in parsedCards" :key="index">
      <component
        :is="card.safeLink ? 'a' : 'div'"
        :href="card.safeLink || undefined"
        :target="card.isExternal ? '_blank' : undefined"
        :rel="card.isExternal ? 'noopener noreferrer' : undefined"
        :class="['block-card', { 'has-link': Boolean(card.safeLink) }]"
      >
        <div class="card-content">
          <div class="text-wrapper">
            <template v-for="(block, bIdx) in card.blocks" :key="bIdx">
              <table v-if="block.type === 'table'" class="card-table">
                <thead v-if="block.head.length">
                  <tr>
                    <th v-for="(cell, cIdx) in block.head" :key="cIdx">
                      <template v-for="(tok, tIdx) in cell" :key="tIdx">
                        <img
                          v-if="tok.type === 'img'"
                          :src="tok.src"
                          :alt="tok.alt"
                          loading="lazy"
                        />
                        <a
                          v-else-if="tok.type === 'link'"
                          :href="tok.href"
                          :target="tok.external ? '_blank' : undefined"
                          :rel="tok.external ? 'noopener noreferrer' : undefined"
                        >{{ tok.text }}</a>
                        <strong v-else-if="tok.type === 'strong'">{{ tok.text }}</strong>
                        <em v-else-if="tok.type === 'em'">{{ tok.text }}</em>
                        <code v-else-if="tok.type === 'code'">{{ tok.text }}</code>
                        <span v-else>{{ tok.text }}</span>
                      </template>
                    </th>
                  </tr>
                </thead>
                <tbody v-if="block.rows.length">
                  <tr v-for="(row, rIdx) in block.rows" :key="rIdx">
                    <td v-for="(cell, cIdx) in row" :key="cIdx">
                      <template v-for="(tok, tIdx) in cell" :key="tIdx">
                        <img
                          v-if="tok.type === 'img'"
                          :src="tok.src"
                          :alt="tok.alt"
                          loading="lazy"
                        />
                        <a
                          v-else-if="tok.type === 'link'"
                          :href="tok.href"
                          :target="tok.external ? '_blank' : undefined"
                          :rel="tok.external ? 'noopener noreferrer' : undefined"
                        >{{ tok.text }}</a>
                        <strong v-else-if="tok.type === 'strong'">{{ tok.text }}</strong>
                        <em v-else-if="tok.type === 'em'">{{ tok.text }}</em>
                        <code v-else-if="tok.type === 'code'">{{ tok.text }}</code>
                        <span v-else>{{ tok.text }}</span>
                      </template>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p v-else>
                <template v-for="(tok, tIdx) in block.tokens" :key="tIdx">
                  <br v-if="tok.type === 'br'" />
                  <img
                    v-else-if="tok.type === 'img'"
                    :src="tok.src"
                    :alt="tok.alt"
                    loading="lazy"
                  />
                  <a
                    v-else-if="tok.type === 'link'"
                    :href="tok.href"
                    :target="tok.external ? '_blank' : undefined"
                    :rel="tok.external ? 'noopener noreferrer' : undefined"
                  >{{ tok.text }}</a>
                  <strong v-else-if="tok.type === 'strong'">{{ tok.text }}</strong>
                  <em v-else-if="tok.type === 'em'">{{ tok.text }}</em>
                  <code v-else-if="tok.type === 'code'">{{ tok.text }}</code>
                  <span v-else>{{ tok.text }}</span>
                </template>
              </p>
            </template>
          </div>
        </div>
      </component>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'

interface CardInput {
  content?: string
  link?: string
}

type InlineToken =
  | { type: 'text'; text: string }
  | { type: 'br' }
  | { type: 'img'; src: string; alt: string }
  | { type: 'link'; href: string; text: string; external: boolean }
  | { type: 'strong'; text: string }
  | { type: 'em'; text: string }
  | { type: 'code'; text: string }

type BlockNode =
  | { type: 'p'; tokens: InlineToken[] }
  | { type: 'table'; head: InlineToken[][]; rows: InlineToken[][][] }

const props = withDefaults(
  defineProps<{
    cards: CardInput[]
    size?: 'small' | 'medium' | 'big'
  }>(),
  { size: 'medium' }
)

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url)
}

function sanitizeUrl(raw?: string): string {
  if (!raw) return ''
  const trimmed = raw.trim()
  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../')
  ) {
    return trimmed.startsWith('/') ? withBase(trimmed) : trimmed
  }
  return ''
}

function formatAlt(rawAlt: string, src: string): string {
  const cleaned = rawAlt.trim()
  if (src.includes('api.mineatar.io') || src.includes('playerHeads')) {
    return ''
  }
  if (!cleaned || /^img-\d*$/i.test(cleaned) || /^demo_img_\d+$/i.test(cleaned)) {
    return 'Изображение'
  }
  return cleaned
}

const INLINE_RE =
  /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*\n]+)\*/g

function parseInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = []
  let last = 0
  INLINE_RE.lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = INLINE_RE.exec(text)) !== null) {
    if (match.index > last) {
      tokens.push({ type: 'text', text: text.slice(last, match.index) })
    }
    if (match[1] !== undefined || match[2] !== undefined) {
      const src = sanitizeUrl(match[2])
      if (src) {
        tokens.push({ type: 'img', src, alt: formatAlt(match[1] || '', match[2]) })
      }
    } else if (match[3] !== undefined && match[4] !== undefined) {
      const href = sanitizeUrl(match[4])
      if (href) {
        tokens.push({
          type: 'link',
          href,
          text: match[3],
          external: isExternalUrl(match[4]),
        })
      } else {
        tokens.push({ type: 'text', text: match[3] })
      }
    } else if (match[5] !== undefined) {
      tokens.push({ type: 'strong', text: match[5] })
    } else if (match[6] !== undefined) {
      tokens.push({ type: 'code', text: match[6] })
    } else if (match[7] !== undefined) {
      tokens.push({ type: 'em', text: match[7] })
    }
    last = INLINE_RE.lastIndex
  }
  if (last < text.length) {
    tokens.push({ type: 'text', text: text.slice(last) })
  }
  return tokens
}

function splitTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map((c) => c.trim())
}

function isSeparatorRow(line: string): boolean {
  const cells = splitTableRow(line)
  return cells.length > 0 && cells.every((c) => /^:?-{1,}:?$/.test(c))
}

function parseBlocks(raw: string): BlockNode[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  const blocks: BlockNode[] = []
  let paraTokens: InlineToken[] = []

  const flushPara = () => {
    if (paraTokens.length) {
      blocks.push({ type: 'p', tokens: paraTokens })
      paraTokens = []
    }
  }

  let i = 0
  while (i < lines.length) {
    const line = lines[i].trim()
    if (!line) {
      flushPara()
      i++
      continue
    }
    if (line.includes('|') && i + 1 < lines.length && isSeparatorRow(lines[i + 1])) {
      flushPara()
      const head = splitTableRow(line).map((c) => parseInline(c))
      i += 2
      const rows: InlineToken[][][] = []
      while (i < lines.length && lines[i].trim().includes('|')) {
        rows.push(splitTableRow(lines[i]).map((c) => parseInline(c)))
        i++
      }
      blocks.push({ type: 'table', head, rows })
      continue
    }
    if (paraTokens.length) {
      paraTokens.push({ type: 'br' })
    }
    paraTokens.push(...parseInline(line))
    i++
  }
  flushPara()
  return blocks
}

const parsedCards = computed(() =>
  props.cards.map((card) => {
    const safeLink = sanitizeUrl(card.link)
    return {
      safeLink,
      isExternal: Boolean(card.link && isExternalUrl(card.link)),
      blocks: parseBlocks(card.content || ''),
    }
  })
)
</script>

<style scoped>
.block-card-container {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -8px;
}

.block-card-container.small .block-card {
  width: calc(25% - 16px);
}
.block-card-container.medium .block-card {
  width: calc(33.333% - 16px);
}
.block-card-container.big .block-card {
  width: calc(50% - 16px);
}

@media (max-width: 1024px) {
  .block-card-container.small .block-card,
  .block-card-container.medium .block-card {
    width: calc(50% - 16px);
  }
}

@media (max-width: 768px) {
  .block-card-container.small .block-card,
  .block-card-container.medium .block-card,
  .block-card-container.big .block-card {
    width: calc(100% - 16px);
  }
}

.block-card {
  margin: 8px;
  display: flex;
  flex-direction: column;
  text-decoration: none !important;
  background-color: var(--vp-c-bg-soft);
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  height: auto;
  overflow: hidden;
}

.block-card.has-link {
  border-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.block-card.has-link:hover {
  transform: translateY(-4px);
  border-color: var(--vp-c-brand-2);
  box-shadow: var(--vp-shadow-2);
}

.block-card:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.card-content {
  padding: 20px;
  color: var(--vp-c-text-1);
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
}

.text-wrapper {
  width: 100%;
}

.card-content p {
  margin: 0;
  color: var(--vp-c-text-1);
}

.card-content img {
  max-width: 100%;
  border-radius: 6px;
}

.card-table {
  width: 100%;
  margin: 8px 0 0;
  border-collapse: collapse;
}

.card-table th,
.card-table td {
  padding: 6px 8px;
  border: 1px solid var(--vp-c-divider);
  vertical-align: middle;
}

.card-table img {
  display: inline-block;
  vertical-align: middle;
}
</style>
