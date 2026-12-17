function setLanguage(lang) {
  // Update normal text
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });

  // Update HTML-enabled translations (links, formatting)
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = translations[lang][el.dataset.i18nHtml];
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute(
      "placeholder",
      translations[lang][el.dataset.i18nPlaceholder],
    );
  });

  // Store current language (needed for read more toggle)
  window.currentLang = lang;
}

setLanguage("en");

// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("thankYouMessage");

// Hide previous confirmation when the visitor edits the form
contactForm?.addEventListener("input", () => {
  contactFeedback?.classList.add("d-none");
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  contactFeedback?.classList.add("d-none");

  const nameField = document.getElementById("contactName");
  const emailField = document.getElementById("contactEmail");
  const messageField = document.getElementById("contactMsg");

  // Normalize input and remove control characters from the name
  nameField.value = nameField.value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim();

  emailField.value = emailField.value.trim();
  messageField.value = messageField.value.trim();

  // Validate again after trimming whitespace
  if (!contactForm.reportValidity()) {
    return;
  }

  // Safely encode the email subject
  const subject = encodeURIComponent(
    `Portfolio contact from ${nameField.value}`,
  );

  // Normalize email body line breaks
  const bodyText = (
    `Name: ${nameField.value}\n` +
    `Email: ${emailField.value}\n\n` +
    `Message:\n${messageField.value}`
  ).replace(/\r\n|\r|\n/g, "\r\n");

  const body = encodeURIComponent(bodyText);

  // Show draft preparation feedback
  contactFeedback?.classList.remove("d-none");

  // Open the visitor's email application
  window.location.href = `mailto:Israel.Garcia.Real@student.laurea.fi?subject=${subject}&body=${body}`;
});

// Read more / Read less toggle

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".read-more-btn");
  if (!btn) return;

  const slide = btn.closest(".carousel-item");
  const moreText = slide?.querySelector(".more-text");
  if (!moreText) return;

  const isOpen = moreText.classList.toggle("is-open");

  const lang = window.currentLang || "en";
  const moreKey = btn.dataset.i18n;
  const lessKey = btn.dataset.i18nAlt;

  btn.textContent = isOpen
    ? translations[lang][lessKey]
    : translations[lang][moreKey];
});

// Automatic footer year
const yearEl = document.getElementById("footerYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// =========================
// COMPETENCY DETAILS MODAL
// =========================

const competencyModal = document.getElementById("competencyModal");

competencyModal?.addEventListener("show.bs.modal", (event) => {
  const button = event.relatedTarget;
  const card = button?.closest(".competency-card");

  if (!card) return;

  // Retrieve the selected competency's identity color
  const competencyColor = getComputedStyle(card)
    .getPropertyValue("--competency-color")
    .trim();

  // Apply the same color to the modal
  competencyModal.style.setProperty("--competency-color", competencyColor);

  const title = card.querySelector(".course-title");
  const description = card.querySelector(".competency-description");

  const modalTitle = document.getElementById("competencyModalTitle");
  const modalText = document.getElementById("competencyModalText");

  // Preserve translation keys
  modalTitle.dataset.i18n = title.dataset.i18n;
  modalText.dataset.i18n = description.dataset.i18n;

  // Display the content in the currently selected language
  modalTitle.textContent = title.textContent;
  modalText.textContent = description.textContent;
});

// Release focus before the competency modal closes
competencyModal?.addEventListener("hide.bs.modal", () => {
  const focusedElement = document.activeElement;

  if (competencyModal.contains(focusedElement)) {
    focusedElement.blur();
  }
});

// =========================
// SKILLS DETAILS MODAL
// =========================

const skillsModal = document.getElementById("skillsModal");

skillsModal?.addEventListener("show.bs.modal", (event) => {
  const button = event.relatedTarget;
  const card = button?.closest(".skill-card");

  if (!card) return;

  // Retrieve the category identity color
  const skillColor = getComputedStyle(card)
    .getPropertyValue("--competency-color")
    .trim();

  skillsModal.style.setProperty("--competency-color", skillColor);

  // Retrieve the selected category content
  const title = card.querySelector(".skill-title");
  const description = card.querySelector(".skill-description");
  const technologies = card.querySelector(".skill-technologies");

  // Retrieve the modal elements
  const modalTitle = document.getElementById("skillsModalTitle");
  const modalText = document.getElementById("skillsModalText");
  const modalTechnologies = document.getElementById("skillsModalTechnologies");

  // Preserve multilingual functionality
  modalTitle.dataset.i18n = title.dataset.i18n;
  modalText.dataset.i18n = description.dataset.i18n;

  modalTitle.textContent = title.textContent;
  modalText.textContent = description.textContent;

  // Copy the technology logos and their labels
  modalTechnologies.replaceChildren(
    ...Array.from(technologies.children, (element) => element.cloneNode(true)),
  );
});

// Prevent accessibility warnings when closing the modal
skillsModal?.addEventListener("hide.bs.modal", () => {
  const focusedElement = document.activeElement;

  if (skillsModal.contains(focusedElement)) {
    focusedElement.blur();
  }
});

// =========================
// PROJECT DATA
// =========================

const projectDetails = {
  volt: {
    title: "VoltReal",

    statusKey: "projectStatusTesting",
    descriptionKey: "projectVoltDescription",
    developmentKey: "projectVoltDevelopment",

    images: [
      {
        file: "VoltReal_img.webp",
        captionKey: "projectVoltImage1",
      },
      {
        file: "VoltReal_img2.webp",
        captionKey: "projectVoltImage2",
      },
    ],

    technologies: [
      { name: "Python", file: "python-logo.png" },
      { name: "Streamlit", file: "Streamlit_logo.png" },
      { name: "Lovable", file: "lovable-logo-icon.svg" },
      { name: "JavaScript", file: "JS_logo.png" },
      { name: "TypeScript", file: "TypeScript_logo.jpg" },
      { name: "React", file: "React_logo.png" },
      { name: "Tailwind CSS", file: "Tailwind_logo.png" },
      { name: "Vite", file: "Vite_logo.png" },
      { name: "npm", file: "npm_logo.png" },
      { name: "Git", file: "Git_logo.png" },
      { name: "Cloudflare", file: "Cloudfare_logo.png" },
    ],

    links: [
      {
        url: "https://crimson-term-01c7.israelelhuecapantic.workers.dev/",
        labelKey: "projectVoltLiveBtn",
      },
      {
        url: "https://github.com/IsraelGarcia666/chargeflow-dashboard",
        labelKey: "projectGithubBtn",
      },
    ],
  },

  atmos: {
    title: "AtmosReal",

    statusKey: "projectStatusAcademicTesting",
    descriptionKey: "projectAtmosDescription",
    developmentKey: "projectAtmosDevelopment",

    images: [
      {
        file: "AtmosReal_1.webp",
        captionKey: "projectAtmosImage1",
      },
      {
        file: "AtmosReal_2.webp",
        captionKey: "projectAtmosImage2",
      },
      {
        file: "AtmosReal_3.webp",
        captionKey: "projectAtmosImage3",
      },
    ],

    technologies: [
      { name: "JavaScript", file: "JS_logo.png" },
      { name: "Globe.gl", file: "globe_logo.png" },
      { name: "Three.js", file: "ThreeJs_logo.png" },
      { name: "jQuery", file: "Jquery_logo.png" },
      { name: "Chart.js", file: "ChartJs_logo.png" },
      { name: "Open-Meteo API", file: "OpenMeteo_logo.png" },
      { name: "Tailwind CSS", file: "Tailwind_logo.png" },
      { name: "Vite", file: "Vite_logo.png" },
    ],

    links: [
      {
        url: "https://israelgarciareal.dev/AtmosReal/",
        labelKey: "projectAtmosLiveBtn",
      },
      {
        url: "https://github.com/IsraelGarcia666/AtmosReal",
        labelKey: "projectGithubBtn",
      },
      {
        url: "https://youtu.be/ryCJI7wqBtM",
        labelKey: "projectVideoBtn",
      },
    ],
  },

  koti: {
    title: "KotiWatt",

    statusKey: "projectKotiStatus",
    descriptionKey: "projectKotiDescription",
    developmentKey: "projectKotiDevelopment",

    images: [
      {
        file: "KotiWatt_P_vision.webp",
        captionKey: "projectKotiImage1",
      },
      {
        file: "KotiWatt_UserStoryMap_Redesigned.svg",
        captionKey: "projectKotiImage2",
      },
      {
        file: "KotiWatt_Context_Diagram.webp",
        captionKey: "projectKotiImage3",
      },
      {
        file: "Household_ProfileData_Flow_Diagram.webp",
        captionKey: "projectKotiImage4",
      },
      {
        file: "KotiWatt_dashboard.webp",
        captionKey: "projectKotiImage5",
      },
    ],

    technologies: [{ name: "Lucidchart", file: "Lucidchart_logo.png" }],

    links: [
      {
        url: "https://kotiwatt-home-energy-compass.lovable.app/overview",
        labelKey: "projectKotiDemoBtn",
      },
    ],
  },

  metal: {
    title: "Metal Library Infierno 666",

    statusKey: "projectStatusAcademicCompleted",
    descriptionKey: "projectMetalDescription",
    developmentKey: "projectMetalDevelopment",

    images: [
      {
        file: "MetalLibrary_3.webp",
        captionKey: "projectMetalImage1",
      },
      {
        file: "MetalLibrary_4.webp",
        captionKey: "projectMetalImage2",
      },
      {
        file: "MetalLibrary_5.webp",
        captionKey: "projectMetalImage3",
      },
      {
        file: "MetalLibrary_2.webp",
        captionKey: "projectMetalImage4",
      },
    ],

    technologies: [
      { name: "HTML5", file: "html-logo2.png" },
      { name: "CSS3", file: "css_logo.png" },
      { name: "JavaScript", file: "JS_logo.png" },
      { name: "Git", file: "Git_logo.png" },
      { name: "GitHub", file: "github-logo.png" },
    ],

    links: [
      {
        url: "https://www.israelgarciareal.dev/Metal-Library-Infierno-666/",
        labelKey: "projectMetalLiveBtn",
      },
      {
        url: "https://github.com/IsraelGarcia666/Metal-Library-Infierno-666",
        labelKey: "projectGithubBtn",
      },
      {
        url: "https://www.youtube.com/watch?v=ImrZZ7ui_9I",
        labelKey: "projectVideoBtn",
      },
    ],
  },

  portfolio: {
    titleKey: "projectPortfolioTitle",
    statusKey: "projectPortfolioStatus",
    descriptionKey: "projectPortfolioDescription",
    developmentKey: "projectPortfolioDevelopment",

    images: [
      {
        file: "Portfolio_v1_B.webp",
        captionKey: "projectPortfolioCaption1",
      },
      {
        file: "Portfolio_v1_A.webp",
        captionKey: "projectPortfolioCaption2",
      },
      {
        file: "Portfolio_v1_C.webp",
        captionKey: "projectPortfolioCaption3",
      },
    ],

    technologies: [
      { name: "HTML5", file: "html-logo2.png" },
      { name: "CSS3", file: "css_logo.png" },
      { name: "Bootstrap", file: "bootstrap-logo.png" },
      { name: "JavaScript", file: "JS_logo.png" },
      { name: "Git", file: "Git_logo.png" },
      { name: "GitHub", file: "github-logo.png" },
      { name: "VS Code", file: "VScode_logo.png" },
    ],

    links: [
      {
        url: "https://github.com/IsraelGarcia666/IsraelGarcia666.github.io",
        labelKey: "projectGithubBtn",
      },
    ],
  },

  jacome: {
    title: "Guillermo Jácome",
    statusKey: "projectJacomeStatus",
    descriptionKey: "projectJacomeDescription",
    developmentKey: "projectJacomeDevelopment",

    images: [
      {
        file: "JacomeWeb_1.webp",
        captionKey: "projectJacomeCaption1",
      },
      {
        file: "JacomeWeb_2.webp",
        captionKey: "projectJacomeCaption2",
      },
      {
        file: "JacomeWeb_2_B.webp",
        captionKey: "projectJacomeCaption3",
      },
      {
        file: "JacomeWeb_3.webp",
        captionKey: "projectJacomeCaption4",
      },
    ],

    technologies: [
      { name: "HTML5", file: "html-logo2.png" },
      { name: "CSS3", file: "css_logo.png" },
      { name: "JavaScript", file: "JS_logo.png" },
      { name: "Git", file: "Git_logo.png" },
      { name: "GitHub", file: "github-logo.png" },
      { name: "VS Code", file: "VScode_logo.png" },
    ],

    links: [
      {
        url: "https://www.guillermojacome.com/",
        labelKey: "projectJacomeWebsiteBtn",
      },
      {
        url: "https://github.com/IsraelGarcia666/guillermo-jacome_website",
        labelKey: "projectGithubBtn",
      },
    ],
  },

  whizz: {
    title: "WhizzYou",
    statusKey: "projectWhizzStatus",
    descriptionKey: "projectWhizzDescription",
    developmentKey: "projectWhizzDevelopment",

    images: [
      {
        file: "WhizzYou_1.webp",
        captionKey: "projectWhizzImage1",
      },
      {
        file: "WhizzYou_3.webp",
        captionKey: "projectWhizzImage2",
      },
      {
        file: "WhizzYou_4.webp",
        captionKey: "projectWhizzImage3",
      },
      {
        file: "WhizzYou_2.webp",
        captionKey: "projectWhizzImage4",
      },
    ],

    technologies: [
      { name: "MySQL / SQL", file: "MySQL_logo.png" },
      { name: "HeidiSQL", file: "HeidiS_logo.png" },
    ],

    links: [],
  },

  turn: {
    title: "TurnBonusRaptor",
    statusKey: "projectTurnStatus",
    descriptionKey: "projectTurnDescription",
    developmentKey: "projectTurnDevelopment",

    images: [
      {
        file: "TurnBonusRaptor_1.webp",
        captionKey: "projectTurnImage1",
      },
      {
        file: "TurnBonusRaptor_2.webp",
        captionKey: "projectTurnImage2",
      },
      {
        file: "TurnBonusRaptor_5.webp",
        captionKey: "projectTurnImage3",
      },
      {
        file: "TurnBonusRaptor_6.webp",
        captionKey: "projectTurnImage4",
      },
    ],

    technologies: [
      { name: "HTML5", file: "html-logo2.png" },
      { name: "CSS3", file: "css_logo.png" },
      { name: "JavaScript", file: "JS_logo.png" },
      { name: "Git", file: "Git_logo.png" },
      { name: "GitHub", file: "github-logo.png" },
      { name: "VS Code", file: "VScode_logo.png" },
    ],

    links: [
      {
        url: "https://www.israelgarciareal.dev/TurnBonusRaptor/",
        labelKey: "projectTurnLiveBtn",
      },
      {
        url: "https://github.com/IsraelGarcia666/TurnBonusRaptor",
        labelKey: "projectGithubBtn",
      },
    ],
  },
};

// =========================
// PROJECT DETAILS MODAL
// =========================

const projectModal = document.getElementById("projectModal");

if (projectModal) {
  let activeProject = null;
  let activeProjectButton = null;
  let currentProjectImage = 0;

  const modalTitle = document.getElementById("projectModalTitle");
  const modalStatus = document.getElementById("projectModalStatus");
  const modalDescription = document.getElementById("projectModalDescription");
  const modalDevelopment = document.getElementById("projectModalDevelopment");
  const modalTechnologies = document.getElementById("projectModalTechnologies");
  const modalLinks = document.getElementById("projectModalLinks");

  const gallery = document.getElementById("projectGallery");
  const galleryImage = document.getElementById("projectGalleryImage");
  const galleryLink = document.getElementById("projectGalleryLink");
  const galleryCaption = document.getElementById("projectGalleryCaption");
  const galleryCounter = document.getElementById("projectGalleryCounter");
  const galleryPrev = document.getElementById("projectGalleryPrev");
  const galleryNext = document.getElementById("projectGalleryNext");

  // Retrieve translations in the active language

  function getProjectText(key) {
    const lang = window.currentLang || "en";

    return translations[lang]?.[key] ?? translations.en[key] ?? "";
  }

  // Preserve multilingual functionality

  function setProjectText(element, key) {
    element.dataset.i18n = key;
    element.textContent = getProjectText(key);
  }

  // Shared modal interface translations

  setProjectText(
    document.getElementById("projectDevelopmentHeading"),
    "projectDevelopmentHeading",
  );

  setProjectText(
    document.getElementById("projectTechnologiesHeading"),
    "projectTechnologiesHeading",
  );

  setProjectText(
    document.getElementById("projectModalClose"),
    "projectModalClose",
  );

  setProjectText(
    galleryPrev.querySelector(".visually-hidden"),
    "projectGalleryPrevious",
  );

  setProjectText(
    galleryNext.querySelector(".visually-hidden"),
    "projectGalleryNext",
  );

  // =========================
  // SCREENSHOT GALLERY
  // =========================

  function renderProjectGallery() {
    const images = activeProject?.images || [];

    gallery.hidden = images.length === 0;

    if (!images.length) {
      galleryImage.removeAttribute("src");
      galleryLink.removeAttribute("href");
      return;
    }

    const screenshot = images[currentProjectImage];

    const imagePath = `assets/images/projects/${screenshot.file}`;

    galleryImage.src = imagePath;
    galleryImage.alt = getProjectText(screenshot.captionKey);

    galleryLink.href = imagePath;

    galleryLink.setAttribute(
      "aria-label",
      getProjectText("projectGalleryOpen"),
    );

    setProjectText(galleryCaption, screenshot.captionKey);

    galleryCounter.textContent = `${currentProjectImage + 1} / ${images.length}`;

    galleryPrev.hidden = images.length < 2;
    galleryNext.hidden = images.length < 2;
  }

  function changeProjectImage(direction) {
    const total = activeProject?.images?.length || 0;

    if (!total) return;

    currentProjectImage = (currentProjectImage + direction + total) % total;

    renderProjectGallery();
  }

  galleryPrev.addEventListener("click", () => {
    changeProjectImage(-1);
  });

  galleryNext.addEventListener("click", () => {
    changeProjectImage(1);
  });

  // =========================
  // TECHNOLOGY LOGOS
  // =========================

  function renderProjectTechnologies(technologies) {
    modalTechnologies.replaceChildren();

    technologies.forEach((technology) => {
      const figure = document.createElement("figure");
      figure.className = "skill-technology";

      const image = document.createElement("img");

      image.src = `assets/images/logos/${technology.file}`;
      image.alt = "";
      image.className = "skill-logo";
      image.loading = "lazy";
      image.decoding = "async";

      const caption = document.createElement("figcaption");
      caption.textContent = technology.name;

      figure.append(image, caption);

      modalTechnologies.appendChild(figure);
    });
  }

  // =========================
  // PROJECT LINKS
  // =========================

  function renderProjectLinks(links) {
    modalLinks.replaceChildren();

    links.forEach((link) => {
      const anchor = document.createElement("a");

      anchor.href = link.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.className = "btn btn-sm project-modal-action";

      setProjectText(anchor, link.labelKey);

      modalLinks.appendChild(anchor);
    });
  }

  // =========================
  // OPEN PROJECT GATEWAY
  // =========================

  document
    .querySelectorAll("#projects .project-card[data-project]")
    .forEach((button) => {
      button.addEventListener("click", () => {
        const project = projectDetails[button.dataset.project];

        if (!project) return;

        activeProject = project;
        activeProjectButton = button;
        currentProjectImage = 0;

        // Apply the gateway's identity color

        const projectColor = getComputedStyle(button)
          .getPropertyValue("--project-color")
          .trim();

        projectModal.style.setProperty("--project-color", projectColor);

        // Load the selected project's content

        if (project.titleKey) {
          setProjectText(modalTitle, project.titleKey);
        } else {
          delete modalTitle.dataset.i18n;
          modalTitle.textContent = project.title;
        }

        setProjectText(modalStatus, project.statusKey);
        setProjectText(modalDescription, project.descriptionKey);
        setProjectText(modalDevelopment, project.developmentKey);

        renderProjectGallery();
        renderProjectTechnologies(project.technologies || []);
        renderProjectLinks(project.links || []);

        // Open the reusable Bootstrap modal

        bootstrap.Modal.getOrCreateInstance(projectModal).show(button);
      });
    });

  // Release focus before closing

  projectModal.addEventListener("hide.bs.modal", () => {
    const focusedElement = document.activeElement;

    if (projectModal.contains(focusedElement)) {
      focusedElement.blur();
    }
  });

  // Return keyboard focus to the selected gateway

  projectModal.addEventListener("hidden.bs.modal", () => {
    galleryImage.removeAttribute("src");
    galleryLink.removeAttribute("href");

    activeProjectButton?.focus();

    activeProject = null;
    activeProjectButton = null;
  });
}
