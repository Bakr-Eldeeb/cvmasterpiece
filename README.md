# CV Masterpiece V5

## التشغيل
فك الضغط وافتح الطرفية في المجلد اللي فيه الملف ده، ثم شغّل الأمر التالي.

    python -m http.server 8080 --directory site

افتح http://localhost:8080/ar.html للعربية أو http://localhost:8080/?en للإنجليزية. يحتاج العرض ثلاثي الأبعاد خادمًا محليًا أو استضافة تدعم وحدات JavaScript. مجلد site هو نسخة الإنتاج كاملة، ولا تحتاج تثبيت حزم لتشغيلها.

## What changed
V5 builds on V4's renderer, artwork, type, logo and content. Services are five normal-flow sections with stable URLs ending in #cv-writing, #linkedin, #portfolio, #indeed and #europass. Each service has a directory shortcut. #transformation contains a fictional résumé proof with a draggable divider, native range, and end buttons. There is no pinned service container or horizontal service carousel.

The aperture unwinds into a stack. Separate the sheets, inspect a revised résumé, select a profile layer, bring a fictional print forward, isolate a job-search setting or enlarge the Europass layout. Select a book, open its cover and compare the actual contents. The ending reforms the paper aperture. Rendering is optional. Compact phones initially use the rendered still and activate Three.js on interaction. Reduced motion skips WebGL. The text, details, proof, comparison and regional quote links remain usable.

## Files
- site/index.html and site/ar.html are editable production pages.
- site/chapters.css extends the shared V4 styling. site/main.js measures real chapter positions and manages actions. site/world.js renders the shared scene.
- shots contains browser captures. 00 is the opening, 01–06 are the five services and comparison proof, 07–10 are packages, film, testimonials and contact. Additional captures show book interiors and inspection states.
- CV-Masterpiece-V5.mp4 is an edited 12 fps capture of the rendered Chromium tab with pauses to show interactions. Playback speed does not benchmark hardware.
- QA.md explains the tests. To repeat automated checks install Python Playwright and run npm ci --ignore-scripts. Set CHROME_PATH to Chromium. Run python qa.py and python test_motion.py. Python scripts start their own local HTTP server. No such scripts are required in production.

The V4 archive is separate and unchanged. No public deployment was performed.
