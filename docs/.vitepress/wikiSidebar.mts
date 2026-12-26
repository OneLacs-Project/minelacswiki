import type { DefaultTheme } from 'vitepress'

const ic = (name: string, color = '#ff9f2e') =>
  `<iconify-icon icon="${name}" aria-hidden="true" style="margin-right:0.25rem;color:${color}"></iconify-icon>`

const archive = (label: string) => `${ic('solar:archive-bold-duotone')} ${label}`

export const wikiSidebar: DefaultTheme.Sidebar = {
  '/wiki/': [
    {
      text: '',
      items: [
        { text: `${ic('solar:globe-bold-duotone')} Сайт`, link: 'https://minelacs.online' },
        { text: `${ic('solar:question-circle-bold-duotone')} Как зайти?`, link: '/wiki/how-to-join' },
        { text: `${ic('solar:document-text-bold-duotone')} Правила`, link: '/rules/' },
        { text: `${ic('solar:rocket-bold-duotone')} Лаунчеры`, link: '/wiki/launcher' },
      ],
    },
    {
      text: 'Сезон',
      items: [
        {
          text: `${ic('solar:rocket-2-bold-duotone')} ML Create & Aero 2`,
          link: '/wiki/season/ml-createaero-2',
          collapsed: true,
          items: [
            { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/season/ml-createaero-2/modpack' },
          ],
        },
      ],
    },
    {
      text: 'О нас',
      collapsed: true,
      items: [
        { text: `${ic('solar:users-group-rounded-bold-duotone')} Команда`, link: '/wiki/about-us/team' },
        { text: `${ic('solar:info-circle-bold-duotone')} Проект`, link: '/wiki/about-us/project' },
      ],
    },
    {
      text: 'Архив',
      collapsed: false,
      items: [
        {
          text: archive('ML Spark'),
          link: '/wiki/archive/ml-spark',
          collapsed: true,
          items: [
            { text: `${ic('solar:settings-bold-duotone')} Доп Механики`, link: '/wiki/archive/ml-spark/additional-mechanics' },
            { text: `${ic('solar:music-note-bold-duotone')} Пластинки`, link: '/wiki/archive/ml-spark/music-discs' },
            { text: `${ic('solar:wineglass-bold-duotone')} Brewery`, link: '/brewery/ml-spark/alcoholic-drinks' },
            { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectonePulse`, link: '/wiki/archive/ml-spark/flectone-pulse' },
          ],
        },
        {
          text: archive('ML Create & Aero'),
          link: '/wiki/archive/ml-createaero',
          collapsed: true,
          items: [
            { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-createaero/gallery' },
            { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-createaero/server-map' },
            { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/archive/ml-createaero/modpack' },
            { text: `${ic('solar:running-round-bold-duotone')} ParCool`, link: '/wiki/archive/ml-createaero/parcool' },
          ],
        },
        {
          text: archive('ML World'),
          link: '/wiki/archive/ml-world',
          collapsed: true,
          items: [
            { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-world/server-map' },
            { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-world/gallery' },
            { text: `${ic('solar:settings-bold-duotone')} Доп Механики`, link: '/wiki/archive/ml-world/additional-mechanics' },
            { text: `${ic('solar:wineglass-bold-duotone')} Brewery`, link: '/brewery/ml-world/alcoholic-drinks' },
          ],
        },
        {
          text: archive('ML Legends'),
          link: '/wiki/archive/ml-legends',
          collapsed: true,
          items: [
            { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-legends/server-map' },
            { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/archive/ml-legends/modpack' },
            { text: `${ic('solar:running-round-bold-duotone')} ParCool`, link: '/wiki/archive/ml-legends/parcool' },
          ],
        },
        {
          text: '2024-2025',
          collapsed: true,
          items: [
            {
              text: archive('ML Create 3'),
              link: '/wiki/archive/ml-create-3',
              collapsed: true,
              items: [
                { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-create-3/server-map' },
                { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/archive/ml-create-3/modpack' },
                { text: `${ic('solar:running-round-bold-duotone')} ParCool`, link: '/wiki/archive/ml-create-3/parcool' },
                { text: `${ic('solar:vinyl-record-bold-duotone')} Etched`, link: '/wiki/archive/ml-create-3/etched' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectoneChat`, link: '/wiki/archive/ml-create-3/flectone-chat' },
              ],
            },
            {
              text: archive('ML Legacy'),
              link: '/wiki/archive/ml-legacy',
              collapsed: true,
              items: [
                { text: `${ic('solar:settings-bold-duotone')} Доп Механики`, link: '/wiki/archive/ml-legacy/additional-mechanics' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectonePulse`, link: '/wiki/archive/ml-legacy/flectone-pulse' },
                { text: `${ic('solar:wineglass-bold-duotone')} Brewery`, link: '/brewery/ml-legacy/alcoholic-drinks' },
              ],
            },
            {
              text: archive('ML Dungeons'),
              link: '/wiki/archive/ml-dungeons',
            },
            {
              text: archive('ML Плюс'),
              link: '/wiki/archive/ml-plus',
              collapsed: true,
              items: [
                { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-plus/server-map' },
                { text: `${ic('solar:settings-bold-duotone')} Доп Механики`, link: '/wiki/archive/ml-plus/additional-mechanics' },
                { text: `${ic('solar:pallete-2-bold-duotone')} Загрузка Ресурспаков`, link: '/wiki/archive/ml-plus/resourcepack-load' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectonePulse`, link: '/wiki/archive/ml-plus/flectone-pulse' },
                { text: `${ic('solar:music-note-bold-duotone')} Пластинки`, link: '/wiki/archive/ml-plus/music-discs' },
                { text: `${ic('solar:wineglass-bold-duotone')} Brewery`, link: '/brewery/ml-plus/alcoholic-drinks' },
              ],
            },
            {
              text: archive('ML Create & Magic'),
              link: '/wiki/archive/ml-createmagic',
              collapsed: true,
              items: [
                { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-createmagic/gallery' },
                { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-createmagic/server-map' },
                { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/archive/ml-createmagic/modpack' },
                { text: `${ic('solar:medal-star-circle-bold-duotone')} Значки`, link: '/wiki/archive/ml-createmagic/nickname-custom' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectoneChat`, link: '/wiki/archive/ml-createmagic/flectone-chat' },
                { text: `${ic('solar:vinyl-record-bold-duotone')} Etched`, link: '/wiki/archive/ml-createmagic/etched' },
              ],
            },
            {
              text: archive('ML Magic'),
              link: '/wiki/archive/ml-magic',
              collapsed: true,
              items: [
                { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-magic/gallery' },
                { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-magic/server-map' },
                { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/archive/ml-magic/modpack' },
                { text: `${ic('solar:pallete-2-bold-duotone')} Arts & Crafts`, link: '/wiki/archive/ml-magic/artsncrafts' },
                { text: `${ic('solar:vinyl-record-bold-duotone')} Etched`, link: '/wiki/archive/ml-magic/etched' },
              ],
            },
          ],
        },
        {
          text: '2023-2024',
          collapsed: true,
          items: [
            {
              text: archive('ML Ванила 2'),
              link: '/wiki/archive/ml-vanila-2',
              collapsed: true,
              items: [
                { text: `${ic('solar:settings-bold-duotone')} Доп Механики`, link: '/wiki/archive/ml-vanila-2/additional-mechanics' },
                { text: `${ic('solar:pallete-2-bold-duotone')} Загрузка Ресурспаков`, link: '/wiki/archive/ml-vanila-2/resourcepack-load' },
                { text: `${ic('solar:pen-new-square-bold-duotone')} Изображения на мапах`, link: '/wiki/archive/ml-vanila-2/images-on-maps' },
                { text: `${ic('solar:music-note-bold-duotone')} Пластинки`, link: '/wiki/archive/ml-vanila-2/music-discs' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectoneChat`, link: '/wiki/archive/ml-vanila-2/flectone-chat' },
              ],
            },
            {
              text: archive('ML Create 2'),
              link: '/wiki/archive/ml-create-2',
              collapsed: true,
              items: [
                { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-create-2/gallery' },
                { text: `${ic('solar:map-bold-duotone')} Карта Сервера`, link: '/wiki/archive/ml-create-2/server-map' },
                { text: `${ic('solar:box-bold-duotone')} Сборка`, link: '/wiki/archive/ml-create-2/modpack' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectoneChat`, link: '/wiki/archive/ml-create-2/flectone-chat' },
              ],
            },
            {
              text: archive('ML Ванила'),
              link: '/wiki/archive/ml-vanila',
              collapsed: true,
              items: [
                { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-vanila/gallery' },
                { text: `${ic('solar:chat-round-dots-bold-duotone')} FlectoneChat`, link: '/wiki/archive/ml-vanila/flectone-chat' },
                { text: `${ic('solar:music-note-bold-duotone')} Пластинки`, link: '/wiki/archive/ml-vanila/music-discs' },
                { text: `${ic('solar:palette-bold-duotone')} Мап Арты`, link: '/wiki/archive/ml-vanila/map-arts' },
                { text: `${ic('solar:widget-bold-duotone')} Поделиться Ресурспаком`, link: '/wiki/archive/ml-vanila/share-resourcepack' },
              ],
            },
            {
              text: archive('ML Create'),
              link: '/wiki/archive/ml-create',
              collapsed: true,
              items: [
                { text: `${ic('solar:gallery-bold-duotone')} Галерея`, link: '/wiki/archive/ml-create/gallery' },
                { text: `${ic('solar:stars-bold-duotone')} Хайлайты`, link: '/wiki/archive/ml-create/highlights' },
                { text: `${ic('solar:headphones-round-bold-duotone')} MineMusic Mod`, link: '/wiki/archive/ml-create/minemusic-mod' },
              ],
            },
          ],
        },
        {
          text: 'Прочее',
          collapsed: true,
          items: [
            { text: `${ic('solar:hourglass-bold-duotone')} ML OneBlock`, link: '/wiki/archive/ml-oneblock' },
            { text: `${ic('solar:crown-star-bold-duotone')} MineLacs Ultimate`, link: '/wiki/archive/minelacs-ultimate' },
            { text: `${ic('solar:palette-round-bold-duotone')} ML Pixel`, link: '/wiki/archive/ml-pixel' },
            { text: `${ic('solar:flame-bold-duotone')} Саварубка`, link: '/wiki/archive/sawarubka' },
          ],
        },
      ],
    },
    {
      text: `${ic('solar:cup-star-bold-duotone', '#e381ff')} <span style="color: #e381ff;">PLAY</span> EVENT`,
      collapsed: true,
      items: [
        { text: 'ЧЁ?', link: '/wiki/play/che' },
        { text: 'PLAY 2025', link: '/wiki/play/play25' },
        { text: 'PLAY 2024', link: '/wiki/play/play24' },
        { text: 'PLAY 2023', link: '/wiki/play/play23' },
      ],
    },
  ],
}
