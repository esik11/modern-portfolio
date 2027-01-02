/* All the short text on the site lives here. Longer case studies are in cases.js. */
const OLD_SITE = "https://esik11.github.io/personal_portfolio/"; // still hosts the DREI HUB live demo
const EMAIL = "jeorgeandrei1@gmail.com";
const RESUME = "ELEVENCIONADO_JEORGE_ANDREI_RESUME.pdf";

/* One entry is one folder.
   id: used in the address (#projects/id) and to find its case study in cases.js
   label: the name under the folder    pic: a picture in img/ that peeks out of the open folder
   square: true for square pictures    links: [button text, address] */
const PROJECTS = [
  {
    id: "coffeeshop",
    title: "Softspoken Coffee QR Menu",
    label: "Softspoken Coffee",
    pic: "coffeeshop",
    kind: "Personal project",
    text: "A phone menu for coffee shop customers who are shy, hard of hearing or can't read the board clearly. Scan a QR card, build your drink, then show the order to the barista.",
    stack: "React, TypeScript, CSS, Vite",
    links: [["Try live demo", "https://coffeeshop-qr.netlify.app/"], ["View code", "https://github.com/esik11/coffeeshop-qr"]],
  },
  {
    id: "sidequest",
    title: "SideQuest Supply Thrift Store",
    label: "SideQuest Supply",
    pic: "sidequest",
    kind: "Website for a friend's shop",
    text: "A website for a friend's thrift shop, where every piece is one of a kind. Browse clothes on a hanging rail, then claim one through Instagram.",
    stack: "Next.js, React, TypeScript, Tailwind CSS",
    links: [["Visit website", "https://sidequest-gsc.netlify.app/"]],
  },
  {
    id: "dreihub",
    title: "DREI HUB PC Builder App",
    label: "DREI HUB",
    pic: "dreihub",
    kind: "Personal project",
    text: "A mobile app for building a gaming PC. Pick your parts, watch them fit together in 3D, and see right away if something doesn't match.",
    stack: "React Native, TypeScript, Three.js, Supabase",
    links: [["Try live demo", OLD_SITE + "drei-hub/"]],
  },
  {
    id: "salamatdoc",
    title: "SalamatDoc Clinic System",
    label: "SalamatDoc",
    pic: "salamatdoc",
    kind: "Thesis project, team lead",
    text: "A clinic management system for patient records, appointments and consultations. I handled everything from requirements gathering to deployment.",
    stack: "Laravel, PHP, JavaScript, CSS",
    links: [],
  },
  {
    id: "ccj",
    title: "CCJ Derogatory Records System",
    label: "CCJ Records",
    pic: "ccj",
    kind: "Academic project",
    text: "Replaces paper tracking of complaints and derogatory records. I built the derogatory module: database design, backend logic and interface.",
    stack: "Laravel, PHP, JavaScript, CSS",
    links: [],
  },
];

const SIDE_BUILDS = [
  {
    id: "storytelling",
    title: "Storytelling channel",
    label: "Storytelling channel",
    pic: "story",
    square: true,
    text: "A side hobby exploring video editing and picking up new tools quickly.",
    stack: "YouTube, CapCut, 229K+ views",
    links: [["Watch", "https://www.youtube.com/channel/UCuJYEWTWyWxIFnkayckLn5w"]],
  },
  {
    id: "ranking",
    title: "Ranking channel",
    label: "Ranking channel",
    pic: "rank",
    square: true,
    text: "Experiments with content strategy and editing techniques.",
    stack: "YouTube, Side project",
    links: [["Watch", "https://www.youtube.com/channel/UChgBdkvngZsTE6MItCQzadg"]],
  },
  {
    id: "doipc",
    title: "DOi PC Commercial Website",
    label: "DOi PC Website",
    pic: "doipc",
    text: "A commercial website for a local computer shop in General Santos City, built to improve its online presence and boost sales. Includes a PC set catalog, quote requests and a PHP admin panel.",
    stack: "PHP, HTML, CSS, JavaScript, Completed",
    links: [["Visit live site", "https://doi-pc.gamer.free/"]],
  },
  {
    id: "music",
    title: "Music Licensing Platform",
    label: "Music Licensing",
    text: "Custom Wix website for a music industry client, with an artist song rental system, payment integration and content management.",
    stack: "Wix, freelance, Completed",
    links: [],
  },
];

const TOOLS = ["Laravel", "PHP", "JavaScript", "HTML", "CSS", "Wix", "Database design", "CapCut"];
const LEARNING = ["Google Workspace"];

const SERVICES = [
  ["Full-stack web apps", "Laravel and PHP, from requirements to deployment"],
  ["Responsive websites", "Pages that work on phone, tablet and desktop"],
  ["Wix websites", "Custom Wix builds with payments and content management"],
  ["Database design", "Structured records behind your system"],
  ["Technical support", "Clear help for non-technical users"],
];

/* Small helpers for the windows below */
const link = (text, href, main) =>
  `<a class="btn${main ? " go" : ""}" href="${href}"${/^(https?:|.*\.pdf$)/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
const list = (items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const tags = (items) => `<ul class="tools">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;

/* One entry is one window.
   icon: the name on the desktop (leave it out for no icon)
   at: [left %, top %, width, height]    folders: shows folders instead of html */
const WINDOWS = {
  welcome: {
    title: "Jeorge Andrei",
    at: [15, 8, 560, 530],
    html: `<div class="hello"><div><h1>Building websites. Solving problems remotely.</h1><p>I’m a BSIT graduate who builds full-stack systems and responsive websites for remote clients.</p></div><figure><img src="img/me.webp" alt="Jeorge Andrei" width="420" height="420"><b>Jeorge Andrei</b>Web developer<br>Open to remote work</figure></div>
      <p>${link("Get in touch", "#contact", 1)}</p>
      <div><h3>Tools I work with</h3>${tags([...TOOLS, ...LEARNING.map((t) => t + "<small>learning</small>")])}</div>`,
  },
  projects: { title: "Projects", icon: "Projects", at: [34, 7, 640, 540], folders: PROJECTS },
  builds: { title: "Side builds", icon: "Side builds", at: [28, 11, 640, 540], folders: SIDE_BUILDS, red: true },
  services: {
    title: "How I can help",
    icon: "Services",
    at: [34, 12, 500, 480],
    html: `<div class="rows">${SERVICES.map((s) => `<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("")}</div>
      <p>${link("Email me about your project", `mailto:${EMAIL}?subject=Project%20inquiry`, 1)}</p>`,
  },
  experience: {
    title: "Computer Technician at DOi PC",
    icon: "Experience",
    at: [24, 6, 640, 560],
    html: `<p class="kind">DOi PC Computer Parts &amp; Accessories, February to April 2026 (internship)</p>
      <div class="nums"><div><b>20+</b>client requests handled</div><div><b>100%</b>delivery rate, quality maintained</div></div>
      ${list([
        "Communicated with clients to understand their needs and provide solutions",
        "Managed multiple service requests while maintaining quality standards",
        "Delivered solutions under deadline pressure with minimal supervision",
        "Explained technical fixes clearly to non-technical customers",
        "Collaborated with the team to keep daily operations smooth",
      ])}
      <div><h3>Skills developed</h3>${tags(["Client Communication", "Problem-Solving", "Time Management", "Independent Work", "Quality Assurance", "Team Collaboration"])}</div>
      <h3>Gallery</h3>${INTERNSHIP_PHOTOS}`,
  },
  about: {
    title: "About me",
    icon: "About",
    at: [32, 10, 560, 520],
    html: `<p>I’m a recent BSIT graduate with a strong foundation in web development and design. My academic work gave me hands-on experience building full-stack systems, from database design to user interfaces.</p>
      <p>Video editing and content creation are my side hobbies. They show how quickly I pick up new tools.</p>
      <p>I’m curious, adaptable and self-motivated, comfortable working independently while staying responsive to team needs and client feedback.</p>
      <h3>Professional summary</h3>
      <p>My background centers on web development, with academic projects that gave me real experience managing full development lifecycles. I led my thesis team through requirements gathering, system design, implementation, and deployment.</p>
      <div><h3>Primary strengths</h3>${tags(["Web Development", "Responsive Design", "Full-stack Development", "Client Communication", "Problem Solving"])}</div>
      <h3>What’s next</h3>
      <p>I’m actively looking for remote positions in web development, web design, or full-stack development.</p>
      <p>${link("Get in touch", "#contact", 1)}</p>`,
  },
  education: {
    title: "Education",
    icon: "Education",
    at: [38, 22, 460, 210],
    html: `<h3>Bachelor of Science in Information Technology</h3><p>Ramon Magsaysay Memorial Colleges, school year 2026</p>`,
  },
  contact: {
    title: "Let’s build something together",
    icon: "Contact",
    at: [36, 16, 500, 370],
    html: `<p>Available for remote web development and design work.</p>
      <div class="mail">To<a href="mailto:${EMAIL}">${EMAIL}</a><button class="btn" type="button" id="copy">Copy</button></div>
      <div class="act">${link("Send an email", `mailto:${EMAIL}?subject=Project%20inquiry`, 1)}${link("Resume (PDF)", RESUME)}</div>
      <div class="act">${link("GitHub", "https://github.com/esik11")}${link("Facebook", "https://www.facebook.com/jeorge666")}</div>`,
  },
  viewer: { title: "Picture viewer", at: [14, 3, 900, 760], html: "" },
};
