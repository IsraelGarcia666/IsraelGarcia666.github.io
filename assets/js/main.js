  function setLanguage(lang) {
  // Update normal text
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = translations[lang][el.dataset.i18n];
  });

    // Update HTML-enabled translations (links, formatting)
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = translations[lang][el.dataset.i18nHtml];
  });

  // Update placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.setAttribute(
      "placeholder",
      translations[lang][el.dataset.i18nPlaceholder]
    );
  });

  // Store current language (needed for read more toggle)
  window.currentLang = lang;
}


  setLanguage("en");

// Contact form → show thank you + open email client
document.getElementById("contactForm")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMsg").value.trim();

  // 1) Show thank-you message
  const thankYou = document.getElementById("thankYouMessage");
  thankYou?.classList.remove("d-none");

  // Optional: hide the form after submit
  // this.classList.add("d-none");

  const subject = encodeURIComponent(`Portfolio contact from ${name || "visitor"}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

  // 2) Small delay so the message is visible before mail client opens
  setTimeout(() => {
    window.location.href =
      `mailto:Israel.Garcia.Real@student.laurea.fi?subject=${subject}&body=${body}`;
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
