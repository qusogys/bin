# Акось: Начало новой истории — 3D-аниме на Remotion
Серия 1 «Рождение Акось»: 60 с, 1920×1080, 60 FPS (3600 кадров). Стек: React + Remotion + three.js + three-vrm (VRM-персонажи с cel-shading и контуром). Субтитры и описания сцен показывает пульт `control/` вне видеокадра; в самом видео только финальный титр «ПРОДОЛЖЕНИЕ СЛЕДУЕТ...».

## Запуск
```bash
npm install
npm run audio            # музыка и SFX (процедурно)
# положите 8 файлов public/models/*.vrm (docs/PROMPTS.md, раздел A)
ELEVEN_API_KEY=... ELEVEN_VOICE_MENSCH=... ELEVEN_VOICE_FIJI=... ELEVEN_VOICE_BALZHAN=... \
  ELEVEN_VOICE_UNISEX=... ELEVEN_VOICE_RUSLAN=... ELEVEN_VOICE_BALAUSA=... npm run voice
npm run check            # ровно 60 c, 60 FPS, 1920×1080, реплики и пути внутри сцен
npm run control          # пульт: плеер + субтитры + описания вне кадра
npm run render           # → out/akosya-ep01.mp4
```
`render:silent` — без озвучки, `render:draft` — быстрый черновик. `--concurrency=1` обязателен из-за физики волос. Без .vrm рисуются заглушки.

## Структура
`src/engine` (Actor, poses, SceneView, Fx, lipsync) · `src/library` (characters, sets — общие для серий) · `src/episodes/ep01/episode.json` (всё содержимое серии, генерируется `scripts/build-ep01.py` или правится вручную) · `control/` · `scripts/` · `docs/` (библии, сценарий, раскадровка, промпты, continuity).
Новая серия: `npm run new-episode ep02` → править JSON → добавить импорт в `src/episodes/index.ts`.

## Честно о результате
Не проверено: `npm install` и рендер (нет сети) — проверены только тайминги и генерация аудио. Качество определяют VRM-модели: это уровень VRoid, а не студийный Blender-рендер. Не реализованы отражения, объёмный свет, глубина резкости; пальцы не анимируются отдельно; ходьба, сидение и жесты процедурные, оси костей могут потребовать подстройки в `poses.ts`. Акось — уменьшенная VRM-модель. Если версии Remotion разойдутся: `npx remotion upgrade`.


## Публикация как обычного сайта

Проект собирается в статический сайт; сервер Node.js посетителям не нужен.

```bash
npm install
npm run build:web
```

Загрузите **всё содержимое папки `dist/`** в корневую публичную папку сайта хостинга (`public_html/`, `www/` или `htdocs/`). Сохраняйте структуру `assets/` и `audio/`. Главная страница — `dist/index.html`. Открывайте домен через HTTPS.

Для локальной проверки: `npm run preview:web`. Сборка требует Node.js 18+. Сайт рассчитан на публикацию в корне домена. В исходном архиве нет VRM-моделей (папка `public/models/` пустая), поэтому персонажи будут показаны предусмотренными проектом заглушками, пока модели не добавлены. На телефоне браузер может требовать нажатия Play для запуска звука.
