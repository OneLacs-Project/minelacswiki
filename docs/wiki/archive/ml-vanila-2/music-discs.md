---
outline: deep
lastUpdated: true
description: "Пластинки — Архив сезонов MineLacs Wiki. На нашем сервере можно слушать любую музыку через пластинки используя плагин"
---

<Pill name="ML Ванила 2" link="/wiki/archive/ml-vanila-2" icon="solar:archive-bold-duotone" color="#ff9f2e" /> <br/>

 
# Пластинки
<br/>
<img src="/WIKI/ML-Plus/Music-discs/demo_img_1.png" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 507px; height: 200px;" alt="Скриншот — Пластинки" /> 

На нашем сервере можно слушать любую музыку через пластинки используя плагин
[pv-addon-discs](https://modrinth.com/plugin/pv-addon-discs) на мод [PlasmoVoice](https://www.curseforge.com/minecraft/mc-mods/plasmo-voice)

## Использование
**Вам нужно [назначить](#assign) песню/аудио на любую пластинку в руке**
**Держа пластинку в руке вы также можете [стереть](#erase) песню и вернуть ее в обычное состояние**

## Назначение песни {#assign}

### 1. Поиском
Вам нужно держать любую музыкальную пластинку в руке

Дальше вам нужно прописать команду `/disc search <поисковой запрос>`
``` 
/disc search
```
После вам выведет в чат список вариантов на основе вашего запроса
Нажмите в чате на подходящий чтобы записать на диск мелодию
<img src="/WIKI/ML-Plus/Music-discs/demo_img_2.avif" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 300px; height: 50px;" alt="Скриншот — Пластинки" /> <img src="/WIKI/ML-Plus/Music-discs/demo_img_3.avif" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 300px; height: 57px;" alt="Скриншот — Пластинки" /> <br/>
<img src="/WIKI/ML-Plus/Music-discs/demo_img_4.png" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 266px; height: 63px;" alt="Скриншот — Пластинки" /> <img src="/WIKI/ML-Plus/Music-discs/demo_img_5.png" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 314px; height: 19px;" alt="Скриншот — Пластинки" /> <br/>
<img src="/WIKI/ML-Plus/Music-discs/demo_img_6.avif" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 300px; height: 62px;" alt="Скриншот — Пластинки" /> 

### 2. Ссылкой
Держа пластинку в руке пропишите команду 
`disc burn <ссылка> [Подпись пластинки]`
```
/disc burn
```

<img src="/WIKI/ML-Plus/Music-discs/demo_img_7.avif" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 611px; height: 39px;" alt="Скриншот — Пластинки" /> <img src="/WIKI/ML-Plus/Music-discs/demo_img_8.webp" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 300px; height: 14px;" alt="Скриншот — Пластинки" /> <br/> <img src="/WIKI/ML-Plus/Music-discs/demo_img_9.avif" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 300px; height: 118px;" alt="Скриншот — Пластинки" /> 

#### Поддерживаемые ссылки


| Сервисы | Форматы |
|---|---|
|YouTube видео и стримы|MP3|
|SoundCloud|FLAC|
|Bandcamp|WAV|
|Vimeo|Matroska/WebM (AAC, Opus или Vorbis кодеки)|
|Twitch стримы|MP4/M4A (AAC кодек)|
|Прямые HTTP ссылки|OGG стримы (Opus, Vorbis и FLAC кодеки)|
||AAC стримы|
||Плейлисты (M3U и PLS)|

### 3. Кодом
При использовании поиска `/disc search`, при наведении на песню будет команда `/disc burn` и код по типу `WiszAsVY-pg`. Этим кодом вы можете поделится чтобы другие игроки смогли поставить себе именно такую песню. 

Для этого вам нужно прописать команду `/disc burn [код]`
::: code-group
``` [Команда]
/disc burn
```
``` [Пример]
/disc burn WiszAsVY-pg
```
:::
<img src="/WIKI/ML-Plus/Music-discs/demo_img_10.png" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 265px; height: 66px;" alt="Скриншот — Пластинки" /> 

## Стереть {#erase}
Чтобы вернуть пластинку  в руке в исходное состояние нужно прописать команду 
`/disc erase`
```
/disc erase
```
<img src="/WIKI/ML-Plus/Music-discs/demo_img_11.png" style="display: inline; margin: 0 2px; vertical-align: middle;  width: 141px; height: 18px;" alt="Скриншот — Пластинки" />