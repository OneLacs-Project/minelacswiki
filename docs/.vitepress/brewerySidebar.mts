import type { DefaultTheme } from 'vitepress'

const ic = (name: string) =>
  `<iconify-icon icon="${name}" aria-hidden="true" style="margin-right:0.25rem;color:#ff9f2e"></iconify-icon>`

export const brewerySidebar: DefaultTheme.Sidebar = {
  '/brewery/': [
    { text: `${ic('solar:arrow-left-bold-duotone')} Назад`, link: '/wiki/how-to-join' },
    { text: `${ic('solar:question-circle-bold-duotone')} Что это такое`, link: '/brewery/index' },
    {
      text: `${ic('solar:settings-bold-duotone')} Механики`,
      items: [
        { text: 'Основы', link: '/brewery/mechanics/basics' },
        { text: 'Ферментация', link: '/brewery/mechanics/fermentation' },
        { text: 'Дистилляция', link: '/brewery/mechanics/distillation' },
        {
          text: 'Настойка',
          link: '/brewery/mechanics/infusion',
          collapsed: true,
          items: [
            { text: 'Процесс настойки', link: '/brewery/mechanics/infusion-process' },
          ],
        },
        { text: 'Употребление', link: '/brewery/mechanics/consumption' },
        { text: 'Дополнительно', link: '/brewery/mechanics/additional' },
      ],
    },
    {
      text: 'Архив',
      items: [
        {
          text: 'Рецепты ML-Spark',
          collapsed: true,
          items: [
            { text: `${ic('solar:wineglass-bold-duotone')} Алкогольные напитки`, link: '/brewery/ml-spark/alcoholic-drinks' },
            { text: `${ic('solar:cup-bold-duotone')} Неалкогольные напитки`, link: '/brewery/ml-spark/non-alcoholic-drinks' },
          ],
        },
        {
          text: 'Рецепты ML-Plus',
          collapsed: true,
          items: [
            { text: `${ic('solar:wineglass-bold-duotone')} Алкогольные напитки`, link: '/brewery/ml-plus/alcoholic-drinks' },
            { text: `${ic('solar:cup-bold-duotone')} Неалкогольные`, link: '/brewery/ml-plus/non-alcoholic-drinks' },
            { text: `${ic('solar:test-tube-bold-duotone')} Особые напитки`, link: '/brewery/ml-plus/special-drinks' },
          ],
        },
        {
          text: 'Рецепты ML-Legacy',
          collapsed: true,
          items: [
            { text: `${ic('solar:wineglass-bold-duotone')} Алкогольные напитки`, link: '/brewery/ml-legacy/alcoholic-drinks' },
            { text: `${ic('solar:cup-bold-duotone')} Неалкогольные`, link: '/brewery/ml-legacy/non-alcoholic-drinks' },
            { text: `${ic('solar:test-tube-bold-duotone')} Особые напитки`, link: '/brewery/ml-legacy/special-drinks' },
          ],
        },
        {
          text: 'Рецепты ML-World',
          collapsed: true,
          items: [
            { text: `${ic('solar:wineglass-bold-duotone')} Алкогольные напитки`, link: '/brewery/ml-world/alcoholic-drinks' },
            { text: `${ic('solar:cup-bold-duotone')} Неалкогольные`, link: '/brewery/ml-world/non-alcoholic-drinks' },
          ],
        },
      ],
    },
  ],
}
