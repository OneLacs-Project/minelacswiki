---
lastUpdated: false
aside: false
layout: doc
description: "Team — MineLacs Wiki. Подробная информация, гайды и материалы сообщества MineLacs."
---

<script setup>
  import {
    VPTeamPage,
    VPTeamPageTitle,
    VPTeamMembers
  } from 'vitepress/theme'

  const admins = [
    {
      avatar: 'https://minotar.net/helm/0c81442c240b4087851ff50f3d8fd589/160.png',
      name: 'SawaDawa177_',
      title: 'Создатель',
      links: [
        { icon: 'github', link: 'https://github.com/notsawadawa177' },
        { icon: 'discord', link: 'https://discord.com/users/803639665960681502' },
        { icon: 'youtube', link: 'https://www.youtube.com/@MineLacs/videos' },
        { icon: 'twitch', link: 'https://www.twitch.tv/sawadawa177' }
      ]
    },
    {
      avatar: 'https://minotar.net/helm/ceb1b631d2ff41668458e4c8498e1248/160.png',
      name: 'GreatShow6102',
      title: 'Администратор, Редактор Вики',
      links: [
        { icon: 'github', link: 'https://github.com/VGSS6102/' },
        { icon: 'discord', link: 'https://discord.com/users/508385398666297383' }
      ]
    },
  ]

  const moderators = [
    {
      avatar: 'https://minotar.net/helm/d2b496f0c2b048498deea6bda731a7eb/160.png',
      name: 'Nub4ik1',
      title: 'Модератор',
      links: [
        { icon: 'discord', link: 'https://discord.com/users/733200455324401676' },
        { icon: 'youtube', link: 'https://www.youtube.com/@Nub4_ik' },
        { icon: 'twitch', link: 'https://www.twitch.tv/nub4ik1' }
      ]
    },
    {
      avatar: 'https://minotar.net/helm/9806b0b5baa248c6b70e64af239a78eb/160.png',
      name: 'DVD314',
      title: 'Хелпер',
      links: [
        { icon: 'discord', link: 'https://discord.com/users/506820120694358036' }
      ]
    },
  ]

  const other = [
    {
      avatar: 'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/google-gemini-icon.png',
      name: 'Google Gemini',
      links: [
        {icon: 'googlegemini', link: 'https://gemini.google.com/'}
      ]
    }
  ]
</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title> Администрация  </template>
  </VPTeamPageTitle>
  <VPTeamMembers size="medium" :members="admins" />
<br/>
<div class="vp-center">

## Модерация
</div>
<VPTeamMembers size="medium" :members="moderators" />
<br/>
<div class="vp-center">

## Другие
<VPTeamMembers size="small" :members="other" />
</div>
</VPTeamPage>




