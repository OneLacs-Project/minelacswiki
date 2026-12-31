import { defineConfig, type HeadConfig } from 'vitepress'
import { wikiSidebar } from './wikiSidebar.mts'
import { rulesSidebar } from './rulesSidebar.mts'
import { brewerySidebar } from './brewerySidebar.mts'
import { figure } from '@mdit/plugin-figure'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import llmstxt from 'vitepress-plugin-llms'

const SITE_URL = 'https://wiki.minelacs.online'

function expandVueComponentsForLlm(content: string): string {
  let out = content

  // Preserve <Pill name="..." link="..." /> as readable Markdown links/text
  out = out.replace(/<Pill\b([^>]*?)\/>/gs, (_m, attrs: string) => {
    const nameMatch = attrs.match(/\bname=(["'])(.*?)\1/)
    const linkMatch = attrs.match(/\blink=(["'])(.*?)\1/)
    if (!nameMatch) return ''
    const name = nameMatch[2].trim()
    const link = linkMatch?.[2]?.trim()
    return link ? `[${name}](${link})` : `**${name}**`
  })

  // Preserve <Links :items="[...]" /> and <BoxCube :items="[...]" /> as Markdown lists
  out = out.replace(/<(?:Links|BoxCube)\b[^>]*?:items="\[([\s\S]*?)\]"\s*\/>/g, (_m, body: string) => {
    const uncommented = body.replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '')
    const items: string[] = []
    for (const objMatch of uncommented.matchAll(/\{([^{}]*)\}/g)) {
      const obj = objMatch[1]
      const nameMatch = obj.match(/\bname\s*:\s*(['"])(.*?)\1/)
      if (!nameMatch) continue
      const name = nameMatch[2].trim()
      const linkMatch = obj.match(/\blink\s*:\s*(['"])(.*?)\1/)
      const descMatch = obj.match(/\bdesc\s*:\s*(['"])(.*?)\1/)
      const link = linkMatch?.[2]?.trim()
      const desc = descMatch?.[2]?.trim()
      const label = link ? `[${name}](${link})` : name
      items.push(desc ? `- ${label} — ${desc}` : `- ${label}`)
    }
    return items.length ? `\n${items.join('\n')}\n` : ''
  })

  // Preserve <BlockCard title="..." description="..." /> text
  out = out.replace(/<BlockCard\b([\s\S]*?)\/>/g, (_m, attrs: string) => {
    const titleMatch = attrs.match(/\btitle=(["'])(.*?)\1/s)
    const descMatch = attrs.match(/\bdescription=(["'])([\s\S]*?)\1/)
    const parts: string[] = []
    if (titleMatch?.[2]?.trim()) parts.push(`**${titleMatch[2].trim()}**`)
    if (descMatch?.[2]?.trim()) parts.push(descMatch[2].trim())
    return parts.length ? `\n${parts.join('\n\n')}\n` : ''
  })

  return out
}

function wrapLlmPlugins(plugins: ReturnType<typeof llmstxt>) {
  return plugins.map((plugin) => {
    if (!plugin.transform || typeof plugin.transform !== 'function') return plugin
    const origTransform = plugin.transform
    return {
      ...plugin,
      async transform(this: any, content: string, id: string, options?: any) {
        const expanded = expandVueComponentsForLlm(content)
        const res = await origTransform.call(this, expanded, id, options)
        // Return null when we altered content so VitePress renders untouched Vue components to HTML
        return expanded !== content ? null : res
      },
    }
  })
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'MineLacs Wiki',
  description: 'Официальная вики Minecraft-проекта MineLacs: гайды, сезоны, архив, правила и Brewery.',
  lang: 'ru',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'force-dark',
  srcExclude: ['_shared/**'],

  sitemap: {
    hostname: SITE_URL,
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/mlwiki-logo.svg' }],
    ['link', { rel: 'icon', type: 'image/png', href: '/mlwiki-logo.png' }],
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'google-site-verification', content: '78jtsMi2-gj5d_nljCqYdCKFLF0vtosOfLdMm7FwVfE' }],
    ['meta', { name: 'theme-color', content: '#ff6c00' }],
    ['meta', { property: 'og:site_name', content: 'MineLacs Wiki' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'ru_RU' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],

  transformHead({ pageData }) {
    const rel = pageData.relativePath
    const cleanPath = rel
      .replace(/(?:^|\/)index\.md$/, '')
      .replace(/\.md$/, '')
    const canonicalUrl = cleanPath ? `${SITE_URL}/${cleanPath}` : `${SITE_URL}/`
    const pageTitle = pageData.frontmatter?.title || pageData.title || 'MineLacs Wiki'
    const pageDesc =
      pageData.frontmatter?.description ||
      pageData.description ||
      'Официальная вики Minecraft-проекта MineLacs.'

    let ogImage = `${SITE_URL}/og/default.png?v=2`
    if (rel.startsWith('rules/')) {
      ogImage = `${SITE_URL}/og/rules.png?v=2`
    } else if (rel.startsWith('brewery/')) {
      ogImage = `${SITE_URL}/og/brewery.png?v=2`
    } else if (rel.startsWith('wiki/season/ml-createaero-2')) {
      ogImage = `${SITE_URL}/og/createaero-2.png?v=2`
    } else if (rel.startsWith('wiki/')) {
      ogImage = `${SITE_URL}/og/wiki.png?v=2`
    }

    const cleanText = (value: string, maxLen: number) => {
      const stripped = String(value || '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim()
      return stripped.length > maxLen
        ? `${stripped.slice(0, maxLen - 1).trimEnd()}…`
        : stripped
    }

    const embedTitle = cleanText(pageTitle, 80) || 'MineLacs Wiki'
    const embedDesc =
      cleanText(pageDesc, 240) || 'Официальная вики Minecraft-проекта MineLacs.'

    const discordComponentEmbed = JSON.stringify({
      component: {
        type: 17,
        accent_color: 16739328,
        components: [
          {
            type: 9,
            components: [
              {
                type: 10,
                content: `## ${embedTitle}\n${embedDesc}`,
              },
            ],
            accessory: {
              type: 11,
              media: {
                url: `${SITE_URL}/wikihomepagelogo.png`,
              },
            },
          },
          {
            type: 14,
            divider: true,
            spacing: 1,
          },
          {
            type: 1,
            components: [
              {
                type: 2,
                style: 5,
                label: 'Как зайти?',
                url: `${SITE_URL}/wiki/how-to-join`,
              },
              {
                type: 2,
                style: 5,
                label: 'Правила',
                url: `${SITE_URL}/rules/`,
              },
              {
                type: 2,
                style: 5,
                label: 'OneLauncher',
                url: `${SITE_URL}/wiki/launcher#onelauncher`,
              },
            ],
          },
        ],
      },
    }).replace(/</g, '\\u003c')

    const mdAltUrl = cleanPath ? `${SITE_URL}/${cleanPath}.md` : `${SITE_URL}/llms.txt`

    const tags: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['link', { rel: 'alternate', type: 'text/markdown', href: mdAltUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { name: 'twitter:image', content: ogImage }],
      ['script', { id: 'discord:component-embed', type: 'application/json' }, discordComponentEmbed],
    ]
    return tags
  },

  vite: {
    plugins: [
      wrapLlmPlugins(
        llmstxt({
          baseUrl: SITE_URL,
          title: 'MineLacs Wiki',
          description:
            'Официальная вики Minecraft-проекта MineLacs: как зайти, лаунчер OneLauncher, сезоны, архив, правила и рецепты Brewery.',
          ignoreFiles: ['_shared/**'],
          excludeTeam: false,
          excludeBlog: false,
          sidebar: (configSidebar) => {
            const stripHtml = (s?: string) =>
              s ? s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : s
            const cleanItems = (items: any[]): any[] =>
              items
                .filter((item) => !item.link || !/^https?:\/\//.test(item.link))
                .map((item) => ({
                  ...item,
                  text: stripHtml(item.text),
                  ...(item.items ? { items: cleanItems(item.items) } : {}),
                }))
            if (!configSidebar || Array.isArray(configSidebar)) {
              return Array.isArray(configSidebar) ? cleanItems(configSidebar) : configSidebar
            }
            return Object.fromEntries(
              Object.entries(configSidebar).map(([key, val]) => [
                key,
                Array.isArray(val) ? cleanItems(val) : val,
              ])
            )
          },
        })
      ),
    ],
    build: {
      chunkSizeWarningLimit: 1200,
    },
  },

  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag === 'iconify-icon',
      },
    },
  },

  markdown: {
    codeCopyButtonTitle: 'Скопировать код',
    image: {
      lazyLoading: true,
    },
    config: (md) => {
      md.use(figure, { figcaption: 'alt', copyAttrs: '^class$', lazy: true })
      md.use(tabsMarkdownPlugin)
    },
  },

  themeConfig: {
    logo: '/mlwiki-logo.svg',

    search: {
      provider: 'local',
      options: {
        miniSearch: {
          searchOptions: {
            fuzzy: 0.2,
          },
        },
        translations: {
          button: {
            buttonText: 'Поиск',
            buttonAriaLabel: 'Поиск',
          },
          modal: {
            displayDetails: 'Показать подробный список',
            resetButtonTitle: 'Сбросить поиск',
            backButtonTitle: 'Закрыть поиск',
            noResultsText: 'Ничего не найдено по запросу',
            footer: {
              selectText: 'выбрать',
              selectKeyAriaLabel: 'Enter',
              navigateText: 'перейти',
              navigateUpKeyAriaLabel: 'стрелка вверх',
              navigateDownKeyAriaLabel: 'стрелка вниз',
              closeText: 'закрыть',
              closeKeyAriaLabel: 'Escape',
            },
          },
        },
      },
    },

    outline: { label: 'Содержание страницы' },

    docFooter: {
      prev: 'Предыдущая страница',
      next: 'Следующая страница',
    },

    lastUpdated: {
      formatOptions: { dateStyle: 'short', forceLocale: true },
      text: 'Обновлено',
    },

    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Вернуться к началу',
    darkModeSwitchLabel: 'Оформление',
    lightModeSwitchTitle: 'Переключить на светлую тему',
    darkModeSwitchTitle: 'Переключить на тёмную тему',
    langMenuLabel: 'Сменить язык',
    skipToContentLabel: 'Перейти к содержимому',

    nav: [
      { text: 'Главная', link: '/' },
      { text: 'Вики', link: '/wiki/how-to-join', activeMatch: '/wiki/' },
      { text: 'Правила', link: '/rules/', activeMatch: '/rules/' },
      { text: 'Наш сайт', link: 'https://minelacs.online/' },
    ],

    sidebar: {
      ...wikiSidebar,
      ...rulesSidebar,
      ...brewerySidebar,
    },

    socialLinks: [
      { icon: 'discord', link: 'https://discord.gg/6u47fz6dCP', ariaLabel: 'Discord' },
      { icon: 'telegram', link: 'https://t.me/minelacs', ariaLabel: 'Telegram' },
      { icon: 'youtube', link: 'https://www.youtube.com/@MineLacs', ariaLabel: 'YouTube' },
      { icon: 'github', link: 'https://github.com/OneLacs-Project/minelacswiki', ariaLabel: 'GitHub' },
    ],

    footer: {
      message:
        'Not an official Minecraft product. We are in no way affiliated with or endorsed by Mojang Synergies AB, Microsoft Corporation or other rightsholders.',
      copyright: '© 2023-2026 MineLacs. Все права защищены.',
    },
  },
})
