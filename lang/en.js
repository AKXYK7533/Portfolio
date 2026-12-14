/*
  ENGLISH TEXT
  ------------
  How to edit:
  - Change only the words between the backticks ` `
  - Keep the name on the left (like "about.title") exactly the same
  - <strong>word</strong> makes a word bold
  - If a line is missing in another language file, the English text below is shown instead
  - Timeline / experience items use their id from data.js:
      "<id>.title", "<id>.meta", "<id>.text"
    Optional extras that only appear when you add them:
      "<id>.point1" / "<id>.point2" / "<id>.point3"  → bullet points
      "<id>.lesson"                                   → "What I learned" box
*/
window.LANG = window.LANG || {};

LANG.en = {
  // Browser tab title
  "meta.title": `Anousack Xayyakham | Interpreter, Teacher & AI Web Builder`,

  // Navigation
  "nav.about": `About`,
  "nav.journey": `Journey`,
  "nav.experience": `Experience`,
  "nav.projects": `Projects`,
  "nav.skills": `Skills`,
  "nav.contact": `Contact`,
  "nav.skip": `Skip to content`,

  // Top of page
  "hero.kicker": `Laos → South Korea · 2021–2026`,
  "hero.name": `Anousack Xayyakham`,
  "hero.role": `Interpreter · Teacher · Content Creator · AI Web Builder`,
  "hero.lead": `I am Global Korean Scholarship 2021 student and I connect people across languages and cultures, and I build digital tools that solve real problems. This is the story of mine in South Korea.`,
  "hero.btnJourney": `Explore my journey`,
  "hero.btnContact": `Get in touch`,
  "hero.scroll": `Scroll`,
  "stat.topik": `TOPIK level · Korean`,
  "do.label": `What I do`,
  "do.interpret": `Interpreting`,
  "do.teach": `Teaching`,
  "do.mc": `MC & events`,
  "do.video": `Video storytelling`,
  "do.web": `AI web building`,
  "stat.languages": `Languages`,
  "stat.interns": `Internships in Busan`,
  "stat.awards": `Awards & scholarships`,
  "globe.caption": `My route so far`,

  // About
  "about.eyebrow": `About me`,
  "about.title": `Bridging cultures, building solutions`,
  "about.statement": `I studied in Busan, South Korea for 5 years and 8 months and I graduated from BUFS on Augest 2026. I learned that the most valuable lessons happen outside the classroom.`,
  "about.p1": `During my studies I translated for KOICA projects, dental clinics and ASEAN events, hosted university events as an MC, completed two internships in Busan, and volunteered whenever I could.`,
  "about.p2": `I also love making content creation and Telling stories visually is one of my favorite ways to share an experience.`,
  "about.p3": `Recently I've been using AI to design, build and deploy websites and business tools, including a point-of-sale system for my mom's restaurant and a 24/7 information service for my internship company.`,
  "about.photoCaption": `Graduation day · BUFS`,
  "pillar.connect.title": `Connect`,
  "pillar.connect.text": `Interpreting and hosting in Korean, English and Thai so people can understand each other.`,
  "pillar.create.title": `Create`,
  "pillar.create.text": `Content Creation video to tell stories visually.`,
  "pillar.build.title": `Build`,
  "pillar.build.text": `Designing and deploying websites and business tools with AI.`,

  // Journey (timeline)
  "journey.eyebrow": `My journey`,
  "journey.title": `2021 → 2026<br><em>Five years in South Korea</em>`,
  "journey.lead": `Every year brought a new role, a new challenge and a new lesson. Scroll to travel through them, and select any milestone to read more.`,
  "journey.chapter": `Chapter`,
  "journey.endTitle": `The journey continues`,
  "journey.endText": `Five years in Korea taught me to adapt, to listen and to build. I'm ready for the next destination.`,
  "journey.endBtn": `Let's talk`,

  "year.2021.title": `Departure`,
  "year.2021.text": `I left Laos for South Korea with the Global Korea Scholarship. New country, new language, fresh start.`,
  "year.2022.title": `Settling in`,
  "year.2022.text": `Learning to live, study and work in Korean, one class and one shift at a time.`,
  "year.2023.title": `Stepping up`,
  "year.2023.text": `Competitions, the stage and the interpreter's booth. I started connecting Korea and ASEAN.`,
  "year.2024.title": `Building bridges`,
  "year.2024.text": `Interpreting for government projects, a scholarship from the Busan Global City Foundation, and a trip to Japan.`,
  "year.2025.title": `Going professional`,
  "year.2025.text": `Two internships in Busan, a business trip to Dubai, a startup contest prize, and the first real tools I built with AI.`,
  "year.2026.title": `Graduation & what's next`,
  "year.2026.text": `Graduating from BUFS, teaching and medical interpreting, and my first student passing TOPIK Level 4.`,

  "ticket.boarding": `Boarding pass`,
  "ticket.passenger": `Passenger`,
  "ticket.from": `From`,
  "ticket.to": `To`,
  "ticket.fromValue": `Laos`,
  "ticket.toValue": `South Korea`,
  "ticket.class": `Class`,
  "ticket.classValue": `GKS Scholar`,
  "ticket.year": `Year`,
  "ticket.next": `Next destination`,
  "ticket.nextValue": `working with?`,

  // Categories (labels on milestones)
  "cat.scholarship": `Scholarship`,
  "cat.award": `Award`,
  "cat.intern": `Internship`,
  "cat.interpret": `Interpreting`,
  "cat.mc": `Hosting`,
  "cat.teach": `Teaching`,
  "cat.work": `Part-time work`,
  "cat.volunteer": `Volunteering`,
  "cat.project": `Project`,
  "cat.business": `Business trip`,
  "cat.travel": `Travel`,
  "cat.milestone": `Milestone`,

  // ----- Timeline & experience items (ids come from data.js) -----
  "gks.title": `Global Korea Scholarship (GKS)`,
  "gks.meta": `Korean government scholarship`,
  "gks.text": `A Korean government scholarship for international students. I was selected as one of the top four Lao students.`,
  "gks.medal": `Scholarship`,

  "bbq.title": `Korean BBQ restaurant`,
  "bbq.meta": `Part-time · Server`,
  "bbq.text": `Served customers in a fast-paced Korean BBQ restaurant.`,

  "volunteer.title": `Volunteering`,
  "volunteer.meta": `Community activities`,
  "volunteer.text": `I volunteered regularly throughout university.`,

  "volTranslate.title": `Volunteer interpreter`,
  "volTranslate.meta": `Community programs`,
  "volTranslate.text": `Interpreted for volunteer programs and community activities.`,

  "expo.title": `World Expo 2030 Busan Bid`,
  "expo.meta": `International student category`,
  "expo.text": `Won first prize in the international student category of a competition supporting Busan's bid to host World Expo 2030.`,
  "expo.medal": `1st Prize`,

  "esports.title": `Busan–ASEAN Esports`,
  "esports.meta": `Esports competition`,
  "esports.text": `Won second prize at the Busan–ASEAN esports competition.`,
  "esports.medal": `2nd Prize`,

  "asean.title": `Interpreter at ASEAN events`,
  "asean.meta": `Interpreter`,
  "asean.text": `Supported communication between Korean and ASEAN participants.`,

  "mc.title": `University MC`,
  "mc.meta": `Master of ceremonies`,
  "mc.text": `Hosted university events and ceremonies in multiple languages.`,

  "koica.title": `Translator for a KOICA project`,
  "koica.meta": `Translator · Korea International Cooperation Agency`,
  "koica.text": `Translated for a Korea International Cooperation Agency (KOICA) project.`,

  "dental.title": `Medical interpreter at a dental clinic`,
  "dental.meta": `Medical interpreter`,
  "dental.text": `Helped foreign patients, espicially Thai and Lao patients communicate with dentists and staff.`,

  "teaching.title": `Cultural teacher at elementary schools`,
  "teaching.meta": `Cultural teacher`,
  "teaching.text": `Taught Korean elementary school students about the culture of Laos.`,

  "wedding.title": `Wedding convention hall`,
  "wedding.meta": `Part-time · Event staff`,
  "wedding.text": `dishwasher, hall serving and event condinator.`,

  "busan.title": `Busan Global City Foundation Scholarship`,
  "busan.meta": `Scholarship`,
  "busan.text": `Awarded a scholarship by the Busan Global City Foundation.`,
  "busan.medal": `Scholarship`,

  "china.title": `Exploring China`,
  "china.meta": `Travel`,
  "china.text": `Sightseeing and discovering a new culture.`,

  "japan.title": `Discovering Japan`,
  "japan.meta": `Travel`,
  "japan.text": `Sightseeing and seeing things from a new perspective.`,

  "zimcarry.title": `Internship at ZimCarry`,
  "zimcarry.meta": `Internship · Busan`,
  "zimcarry.text": `Completed an internship with ZimCarry in Busan.`,

  "denqIntern.title": `Internship at DenQ Implant`,
  "denqIntern.meta": `Internship · Busan`,
  "denqIntern.text": `Built a 24/7 information service for the company and represented it at an international exhibition in Dubai.`,

  "dubai.title": `Business trip to Dubai`,
  "dubai.meta": `With DenQ Implant · United Arab Emirates`,
  "dubai.text": `Went on a business trip to Dubai, representing DenQ Implant at an international exhibition.`,

  "startup.title": `Business Startup Contest`,
  "startup.meta": `Startup competition`,
  "startup.text": `Won second prize at a business startup contest with idea helping international students be able to do part-time and internship in Busan, South Korea easily.`,
  "startup.medal": `2nd Prize`,

  "topikStudent.title": `My first student passed TOPIK Level 4`,
  "topikStudent.meta": `Korean teaching`,
  "topikStudent.text": `The first student I taught passed TOPIK Level 4.`,

  "pos.title": `Restaurant POS System`,
  "pos.tag": `Graduation project`,
  "pos.meta": `Graduation project · Built for my mom's restaurant`,
  "pos.text": `A point-of-sale system I built for my mom's restaurant to take orders, manage the menu and track sales. It replaced manual work with a simple tool the staff use every day.`,
  "pos.point1": `Order taking and billing`,
  "pos.point2": `Menu and price management`,
  "pos.point3": `Sales tracking`,

  "denq.title": `24/7 Information Service for DenQ Implant`,
  "denq.tag": `Internship project`,
  "denq.meta": `Internship project · DenQ Implant, Busan`,
  "denq.text": `An always-on information service that lets customers and partners get answers about DenQ's products and company at any time, without waiting for office hours.`,
  "denq.point1": `Available 24 hours a day, 7 days a week`,
  "denq.point2": `Product and company information`,
  "denq.point3": `Built and deployed with AI tools`,

  "graduation.title": `Graduated from BUFS`,
  "graduation.meta": `Bachelor's degree in Computer Science`,
  "graduation.text": `Completed my Bachelor's degree in Computer Science at Busan University of Foreign Studies.`,

  // Experience
  "exp.eyebrow": `Experience`,
  "exp.title": `Where I've worked and contributed`,
  "exp.lead": `Real responsibilities, real people, real situations. Select any role to see more.`,
  "group.intern": `Internships`,
  "group.interpret": `Interpreting & hosting`,
  "group.work": `Teaching & part-time work`,
  "group.volunteer": `Volunteering`,

  // Projects & achievements
  "projects.eyebrow": `Projects & achievements`,
  "projects.title": `Things I've built`,
  "projects.more": `Read more`,
  "awards.title": `Recognition along the way`,
  "cert.title": `Certificates & invitations`,
  "cert.topik.label": `Korean proficiency`,
  "cert.topik.title": `TOPIK Level 5 certificate`,
  "cert.gks.label": `Scholarship`,
  "cert.gks.title": `Global Korea Scholarship (GKS) completion certificate`,
  "cert.asean.label": `Invitation`,
  "cert.asean.title": `ASEAN Youth Career Mentor: guest speaker invitation`,

  // Skills
  "skills.eyebrow": `Skills & expertise`,
  "skills.title": `What I bring to a team`,
  "skills.lang": `Languages`,
  "skills.comm": `Communication`,
  "skills.digital": `Digital`,
  "skills.business": `Business & people`,
  "lang.lao": `Lao`,
  "lang.korean": `Korean`,
  "lang.english": `English`,
  "lang.thai": `Thai`,
  "lang.native": `Native`,
  "lang.fluent": `Fluent`,
  "lang.topik": `TOPIK Level 5`,
  "skill.translate.title": `Translation & interpreting`,
  "skill.translate.text": `Korean ↔ English ↔ Thai for government projects, clinics and events.`,
  "skill.mc.title": `MC & public speaking`,
  "skill.mc.text": `Hosting university events with confidence in multiple languages.`,
  "skill.teach.title": `Teaching`,
  "skill.teach.text": `Cultural classes for Korean elementary school students.`,
  "skill.ai.title": `AI web development`,
  "skill.ai.text": `Building and deploying websites and web apps with AI tools.`,
  "skill.video.title": `Video recording & editing`,
  "skill.video.text": `Filming, editing and telling stories through video.`,
  "skill.office.title": `Microsoft Office`,
  "skill.office.text": `Excel, Word and PowerPoint for reports, data and presentations.`,
  "skill.service.title": `Customer service`,
  "skill.service.text": `Hospitality experience from restaurants and wedding events.`,
  "skill.expo.title": `International exhibitions`,
  "skill.expo.text": `Represented a Korean company at an exhibition in Dubai.`,

  // Moments (videos & gallery)
  "videos.eyebrow": `Moments`,
  "videos.title": `Stories I've filmed and edited`,
  "gallery.title": `Life in Korea`,

  // Education
  "edu.eyebrow": `Education`,
  "edu.title": `Academic background`,
  "edu.degree": `Bachelor's degree in Computer Science`,
  "edu.school": `Busan University of Foreign Studies (BUFS), South Korea`,
  "edu.note": `Supported by the Global Korea Scholarship and the Busan Global City Foundation Scholarship.`,
  "edu.tagGks": `GKS Scholar`,
  "edu.tagTopik": `TOPIK Level 5`,

  // Contact & footer
  "contact.eyebrow": `Contact`,
  "contact.title": `Let's work <em>together</em>`,
  "contact.lead": `I'm open to roles in TOPIK tutoring, international sales, content creation and AI-powered web development. Feel free to reach out in English, Korean or Thai.`,
  "contact.email": `Email me`,
  "footer.text": `Anousack Xayyakham · All rights reserved`,
  "footer.top": `Back to top ↑`,

  // Detail pop-up
  "modal.close": `Close`,
  "modal.lesson": `What I learned`,
};
