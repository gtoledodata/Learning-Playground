# Learning Playground

A visual interview course about cloud systems, operations, data engineering and AI. Follow an exam submission across eleven lessons, explore five system journeys and rehearse interview answers. Each lesson includes a video, reference documentation and a practice task. Completion is stored in the current browser.

Live course: https://learning-playground.gutoledow.chatgpt.site/

## Run locally

Run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000. The site uses plain HTML, CSS and JavaScript with no build step.

Edit lesson content in `dist/lessons.js` and video links in `dist/videos.js`. Navigation, progress and diagrams are implemented in `dist/app.js`.
