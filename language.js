const englishTranslations = {
  "nav.switchToFrench": "Switch language to French",
  "nav.home": "Home",
  "nav.about": "About me",
  "nav.profile": "Profile",
  "nav.skills": "Skills",
  "nav.education": "Education",
  "nav.experience": "Professional experience",
  "nav.projects": "My projects",
  "nav.contact": "Contact me",
  "footer.copyright": "&copy; Copyright 2026 René Takougnadi | KingBrain | takougnadie.rene@gmail.com | All rights reserved",
  "page.homeTitle": "Home",
  "page.aboutTitle": "About me",
  "page.projectsTitle": "My projects",
  "page.contactTitle": "Contact me",
  "home.greeting": "Hi, I’m René Takougnadi",
  "home.intro": "Welcome to my world, where creativity, technology, and passion come together. Here, I share my projects, ideas, and everything that inspires me.",
  "home.listTitle": "Here’s what you’ll find:",
  "home.item1": "Innovative projects and some of my favorite work",
  "home.item2": "Collaborations and opportunities to create together.",
  "home.closing": "I believe every idea deserves to be explored and every project deserves to shine. Take a look around, discover my work, and if something inspires you, let’s get in touch!",
  "home.aboutButton": "Learn more about me",
  "home.photoAlt": "Portrait of René Takougnadi",
  "footer.universityAlt": "University of Kara",
  "about.heading": "About me",
  "about.subtitle": "Discover my skills, education, and interests",
  "about.photoAlt": "My portrait",
  "about.profileTitle": "Profile",
  "about.profileText": "I’m TAKOUGNADI E. René, also known as <em>KingBrain</em>. I live in Kara and am 18 years old. I’m passionate about learning and developing new skills in the digital world. I’m especially interested in web development, technology, artificial intelligence, big data, and design. Curious and motivated, I enjoy taking on challenges and working on projects that make a difference.",
  "about.skillsTitle": "Skills",
  "about.skill1": "Network cabling and installation",
  "about.skill2": "Web and mobile development",
  "about.skill3": "Time management",
  "about.skill4": "Ability to work under pressure",
  "about.skill5": "Project management and teamwork",
  "about.skill6": "Problem-solving and adaptability",
  "about.educationTitle": "Education",
  "about.education1": "🗓️Currently:<br>Professional degree in Web and Mobile Development<br>University of Kara",
  "about.education2": "🗓️2022–2025:<br>Upper secondary education, Baccalaureate<br>Chaminade College, Kara",
  "about.education3": "🗓️2018–2022:<br>Lower secondary education, BEPC<br>Dongoyo High School",
  "about.interestsTitle": "Interests",
  "about.interest1": "Technology and innovation",
  "about.interest2": "Community projects",
  "about.interest3": "Personal development",
  "about.interest4": "Travel and discovering new cultures",
  "about.interest5": "Sports and creative activities",
  "about.strengthsTitle": "Strengths",
  "about.strength1": "Punctuality",
  "about.strength2": "Energy and initiative",
  "about.strength3": "Reliability",
  "about.strength4": "Creativity",
  "about.strength5": "Respect",
  "about.experienceTitle": "PROFESSIONAL EXPERIENCE",
  "about.moovTitle": "Moov Africa Agent",
  "about.moovText": "Sold and registered SIM cards for the telecommunications company Moov Africa Togo during the <a href=\"#\">Evala festival</a> in the Kabye region of Kozah.<br>🗓️July 2025",
  "about.moovAlt": "My photo at Moov Africa",
  "about.moovLink": "Moov Africa",
  "about.avAlt": "Audiovisual production",
  "about.avTitle": "Audiovisual Technician",
  "about.av1": "Stage setup and sound system management",
  "about.av2": "Live event streaming",
  "about.av3": "Event photography",
  "about.av4": "Video editing and production",
  "projects.heading": "My Projects",
  "projects.subtitle": "Here are a few projects I’ve created as part of my learning journey",
  "projects.churchTitle": "Church Website",
  "projects.churchDescription": "A modern website presenting a church’s activities, events, and important information.",
  "projects.march": "📅 March 2026",
  "projects.view": "View project",
  "projects.portfolioTitle": "Personal Portfolio",
  "projects.portfolioDescription": "A professional portfolio showcasing my skills, experience, and projects.",
  "projects.february": "📅 February 2026",
  "projects.todoTitle": "To-Do List App",
  "projects.todoDescription": "A web app for managing daily tasks: add, remove, and mark activities as complete.",
  "projects.april": "📅 April 2026",
  "projects.busTitle": "UK Bus Platform",
  "projects.inProgress": "In progress",
  "projects.busDescription": "A platform for students to buy and use bus tickets online, without having to ask for tickets at bus stops.",
  "projects.june": "📅 Planned for June 2026",
  "contact.intro": "For collaborations, assistance, or any other enquiry, feel free to contact me using the details below.",
  "contact.formIntro": "You can also send me an email directly using this form.",
  "contact.formTitle": "Send an email",
  "contact.name": "Name",
  "contact.email": "Email",
  "contact.subject": "Subject",
  "contact.service": "Service request",
  "contact.collaboration": "Collaboration",
  "contact.feedback": "Feedback",
  "contact.proposal": "Proposal",
  "contact.other": "Other",
  "contact.otherHint": "Please specify if you selected Other.",
  "contact.message": "Message",
  "contact.send": "Send"
};

const languageSwitch = document.querySelector("#language-switch");
const supportedLanguages = ["en", "fr"];
const savedLanguage = localStorage.getItem("portfolio-language");
const initialLanguage = supportedLanguages.includes(savedLanguage) ? savedLanguage : "en";
const originalContent = new Map(
  Array.from(document.querySelectorAll("[data-i18n]")).map((element) => [element, element.innerHTML])
);
const originalAttributes = new Map();

document.querySelectorAll("[data-i18n-alt], [data-i18n-placeholder], [data-i18n-value], [data-i18n-aria-label], [data-i18n-href], [data-i18n-src]").forEach((element) => {
  originalAttributes.set(element, {
    alt: element.getAttribute("alt"),
    placeholder: element.getAttribute("placeholder"),
    value: element.getAttribute("value"),
    "aria-label": element.getAttribute("aria-label"),
    href: element.getAttribute("href"),
    src: element.getAttribute("src")
  });
});

function setLanguage(language) {
  const selectedLanguage = supportedLanguages.includes(language) ? language : "en";
  const page = document.body.dataset.page;

  document.documentElement.lang = selectedLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translation = englishTranslations[key];

    if (translation === undefined) {
      throw new Error(`Missing English translation: ${key}`);
    }
    element.innerHTML = selectedLanguage === "en" ? translation : originalContent.get(element);
  });

  document.querySelectorAll("[data-i18n-alt], [data-i18n-placeholder], [data-i18n-value], [data-i18n-aria-label], [data-i18n-href], [data-i18n-src]").forEach((element) => {
    const original = originalAttributes.get(element);
    const translationAttributes = {
      alt: "i18nAlt",
      placeholder: "i18nPlaceholder",
      value: "i18nValue",
      "aria-label": "i18nAriaLabel",
      href: "i18nHref",
      src: "i18nSrc"
    };
    Object.entries(translationAttributes).forEach(([attribute, dataKey]) => {
      const key = element.dataset[dataKey];
      if (!key) {
        return;
      }
      const translation = englishTranslations[key];
      if (translation === undefined) {
        throw new Error(`Missing English translation: ${key}`);
      }
      const value = selectedLanguage === "en" ? translation : original[attribute];
      if (value === null) {
        element.removeAttribute(attribute);
      } else {
        element.setAttribute(attribute, value);
      }
    });
  });

  if (!page) {
    throw new Error("Missing page language identifier.");
  }

  if (languageSwitch) {
    const nextLanguage = selectedLanguage === "en" ? "fr" : "en";
    languageSwitch.textContent = nextLanguage === "fr" ? "Français" : "English";
  }
}

if (languageSwitch) {
  languageSwitch.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "en" ? "fr" : "en";
    setLanguage(nextLanguage);
    localStorage.setItem("portfolio-language", nextLanguage);
  });
}

setLanguage(initialLanguage);
