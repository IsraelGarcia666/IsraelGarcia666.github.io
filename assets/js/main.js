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

// Contact form → show thank you + open email client
document
  .getElementById("contactForm")
  ?.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMsg").value.trim();

    // 1) Show thank-you message
    const thankYou = document.getElementById("thankYouMessage");
    thankYou?.classList.remove("d-none");

    // Optional: hide the form after submit
    // this.classList.add("d-none");

    const subject = encodeURIComponent(
      `Portfolio contact from ${name || "visitor"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    // 2) Small delay so the message is visible before mail client opens
    setTimeout(() => {
      window.location.href = `mailto:Israel.Garcia.Real@student.laurea.fi?subject=${subject}&body=${body}`;
    }, 150);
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
