import type { DefaultTheme } from 'vitepress'

const ic = (name: string) =>
  `<iconify-icon icon="${name}" aria-hidden="true" style="margin-right:0.25rem;color:#ff9f2e"></iconify-icon>`

export const rulesSidebar: DefaultTheme.Sidebar = {
  '/rules/': [
    {
      text: '',
      items: [
        { text: `${ic('solar:arrow-left-bold-duotone')} Назад`, link: '/wiki/how-to-join' },
        { text: `${ic('solar:book-2-bold-duotone')} Вступление`, link: '/rules/index' },
        { text: `${ic('solar:pin-bold-duotone')} Термины`, link: '/rules/terms' },
      ],
    },
    {
      text: 'Правила',
      items: [
        { text: `${ic('solar:buildings-2-bold-duotone')} 1. Основа`, link: '/rules/categories/1-general' },
        { text: `${ic('solar:chat-round-line-bold-duotone')} 2. Общение`, link: '/rules/categories/2-communication' },
        { text: `${ic('solar:shield-check-bold-duotone')} 3. Безопасность`, link: '/rules/categories/3-safety' },
        { text: `${ic('solar:gamepad-bold-duotone')} 4. Игровой Процесс`, link: '/rules/categories/4-gameplay' },
        { text: `${ic('solar:users-group-two-rounded-bold-duotone')} 5. Взаимодействия Игроков`, link: '/rules/categories/5-interactions' },
        { text: `${ic('solar:map-point-bold-duotone')} 6. Территории`, link: '/rules/categories/6-territories' },
        { text: `${ic('solar:diamond-bold-duotone')} 7. Экономика`, link: '/rules/categories/7-economy' },
        { text: `${ic('solar:scale-bold-duotone')} 8. Социальные Структуры`, link: '/rules/categories/8-everything-else' },
      ],
    },
    {
      text: 'Прочие Правила',
      items: [
        { text: `${ic('solar:forbidden-circle-bold-duotone')} Запрещенные моды`, link: '/rules/other/prohibited-mods' },
      ],
    },
  ],
}
