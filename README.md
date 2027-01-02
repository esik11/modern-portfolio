# modern-portfolio

Jeorge Andrei's portfolio, shown as an old PC: a boot screen, a desktop with draggable windows, yellow folders for projects, red folders for side builds and a PC tower whose parts open each section.

Plain HTML, CSS and JavaScript. There is nothing to install or build.

## Open it

- With XAMPP: start Apache, then go to http://localhost/modern-portfolio/
- Without XAMPP: double-click `index.html`

## Change it

| To change | Edit |
| --- | --- |
| Projects, side builds, tools, services, contact details | `js/content.js` |
| Case studies, documentation pages, internship photos | `js/cases.js` |
| Colors and layout | `css/style.css` |
| Folder colors and icons | the top of `js/desktop.js` |

To add a project, copy an entry in `PROJECTS` in `js/content.js`, give it a new `id` and put its picture in `img/`. For a case study, add `CASES.your_id` in `js/cases.js`.

Every place has its own address, such as `#projects/sidequest/case`, so it can be shared.

The DREI HUB live demo is in `drei-hub/`. It is a finished build made for the address `/modern-portfolio/drei-hub/app/`, so rebuild it if this site is renamed or moved. Keep `.nojekyll`: without it GitHub Pages skips the `_expo` folder and the demo will not load.

Fonts: IBM Plex Sans, Pixelify Sans and VT323, all under the SIL Open Font License.
