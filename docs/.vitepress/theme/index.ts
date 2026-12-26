// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import { useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme'

import '@theojs/lumen/badge'
import '@theojs/lumen/doc'
import '@theojs/lumen/doc-blocks'
import '@theojs/lumen/pic'
import '@theojs/lumen/icon'
import { DocBoxCube, DocLinks, DocPill, DocVideoLink } from '@theojs/lumen'

import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'
import 'viewerjs/dist/viewer.min.css'
import imageViewer from 'vitepress-plugin-image-viewer'
import './style.css'

import BlockCard from './components/BlockCard.vue'
import HeroBook3D from './components/HeroBook3D.vue'
import HomeSeasonsBar from './components/HomeSeasonsBar.vue'
import MCBottle from './components/MCBottle.vue'
import NotFound from './components/NotFound.vue'

const IGNORED_VIEWER_SRC = ['api.mineatar.io', '/minecraft/playerHeads/']

function shouldViewImage(image: HTMLImageElement): boolean {
  const src = image.getAttribute('src') || ''
  if (IGNORED_VIEWER_SRC.some((part) => src.includes(part))) {
    return false
  }
  if (image.closest('.VPTeamMembers, .VPHomeFeatures, button, a')) {
    return false
  }
  return true
}

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'not-found': () => h(NotFound),
      'home-hero-actions-after': () => h(HomeSeasonsBar),
      'home-hero-image': () => h(HeroBook3D),
    }),
  enhanceApp({ app }) {
    if (!import.meta.env.SSR) {
      document.addEventListener(
        'click',
        (event) => {
          const target = event.target
          if (
            target instanceof HTMLImageElement &&
            target.closest('.vp-doc') &&
            !target.closest('a, button') &&
            (!target.complete || target.naturalWidth === 0)
          ) {
            event.stopPropagation()
          }
        },
        true
      )
    }

    app.component('Pill', DocPill)
    app.component('Links', DocLinks)
    app.component('BoxCube', DocBoxCube)
    app.component('Vid', DocVideoLink)
    app.component('BlockCard', BlockCard)
    app.component('MCBottle', MCBottle)

    enhanceAppWithTabs(app)
  },
  setup() {
    const route = useRoute()
    imageViewer(route, '.vp-doc', {
      transition: false,
      filter: shouldViewImage,
    })
  },
} satisfies Theme
