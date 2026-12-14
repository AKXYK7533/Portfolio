/*
  TIMELINE & EXPERIENCE DATA
  --------------------------
  Every milestone on the site comes from this list.
  - id:   matches the text in lang/en.js ("<id>.title", "<id>.meta", "<id>.text")
  - year: which year of the journey it appears in. To move it, just change the number.
  - cat:  scholarship | award | intern | interpret | mc | teach | work | volunteer | project | business | travel | milestone
  - img:  photo shown in the pop-up and on hover (see images/README.txt)
  - video (projects only, optional): shown instead of the photo on the project card. Either
      a YouTube link, e.g. "https://www.youtube.com/watch?v=abc123" or "https://youtu.be/abc123"
      or a video file in the videos folder, e.g. "videos/pos-demo.mp4"

  The same item can appear in the Journey, Experience, Projects and Awards sections.
*/
window.YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

window.ITEMS = [
  // 2021
  { id: "gks",          year: 2021, cat: "scholarship", img: "images/scholarship-gks.jpg" },

  // 2022
  { id: "bbq",          year: 2022, cat: "work",        img: "images/work-bbq.jpg" },
  { id: "expo",         year: 2022, cat: "award",       img: "images/award-expo2030.jpg" },
  { id: "esports",      year: 2022, cat: "award",       img: "images/award-esports.jpg" },

  // 2023
  { id: "volunteer",    year: 2023, cat: "volunteer",   img: "images/volunteer-1.jpg" },
  { id: "volTranslate", year: 2023, cat: "interpret",   img: "images/translate-volunteer.jpg" },
  { id: "asean",        year: 2023, cat: "interpret",   img: "images/translate-asean.jpg" },
  { id: "mc",           year: 2023, cat: "mc",          img: "images/mc-university.jpg" },

  // 2024
  { id: "koica",        year: 2024, cat: "interpret",   img: "images/translate-koica.jpg" },
  { id: "wedding",      year: 2024, cat: "work",        img: "images/work-wedding.jpg" },
  { id: "busan",        year: 2024, cat: "scholarship", img: "images/scholarship-busan.jpg" },
  { id: "japan",        year: 2024, cat: "travel",      img: "images/travel-japan.jpg" },

  // 2025
  { id: "zimcarry",     year: 2025, cat: "intern",      img: "images/intern-zimcarry.jpg" },
  { id: "denqIntern",   year: 2025, cat: "intern",      img: "images/intern-denq.jpg" },
  { id: "denq",         year: 2025, cat: "project",     img: "images/project-denq.jpg", video: "" },
  { id: "dubai",        year: 2025, cat: "business",    img: "images/travel-dubai.jpg" },
  { id: "startup",      year: 2025, cat: "award",       img: "images/award-startupidea.jpg" },
  { id: "pos",          year: 2025, cat: "project",     img: "images/project-pos.jpg", video: "" },

  // 2026
  { id: "graduation",   year: 2026, cat: "milestone",   img: "images/graduation.jpg" },
  { id: "teaching",     year: 2026, cat: "teach",       img: "images/work-teaching.jpg" },
  { id: "topikStudent", year: 2026, cat: "teach",       img: "images/teach-topik4.jpg" },
  { id: "dental",       year: 2026, cat: "interpret",   img: "images/translate-dental.jpg" },
  { id: "china",        year: 2026, cat: "travel",      img: "images/travel-china.jpg" },
];

// Which categories appear in each group of the Experience section
window.EXPERIENCE_GROUPS = [
  { key: "intern",    cats: ["intern"] },
  { key: "interpret", cats: ["interpret", "mc"] },
  { key: "work",      cats: ["teach", "work"] },
  { key: "volunteer", cats: ["volunteer"] },
];

// Order of the Projects and Awards cards
window.PROJECTS = ["pos", "denq"];
window.AWARDS = ["expo", "esports", "startup", "gks", "busan"];
