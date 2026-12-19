/* Brand Pulse interactions */
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal content as it enters the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Highlight the navigation item for the current section.
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Close the mobile menu after choosing a navigation link.
  const navCollapse = document.getElementById("mainNav");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (window.bootstrap && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Package CTA pre-selects the relevant contact form option.
  const serviceSelect = document.getElementById("service");
  const packageSelect = document.getElementById("package");
  const messageInput = document.getElementById("message");
  let lastAutoMessage = "";
  document.querySelectorAll("[data-package]").forEach(button => {
    button.addEventListener("click", () => {
      const packageName = button.getAttribute("data-package");
      if (serviceSelect) serviceSelect.value = "Monthly Package";
      if (packageSelect && packageName) packageSelect.value = packageName;
      if (messageInput && (!messageInput.value.trim() || messageInput.value === lastAutoMessage)) {
        lastAutoMessage = `I'm interested in the ${packageName}. Please share more details.`;
        messageInput.value = lastAutoMessage;
      }
    });
  });

  // Contact form: create an email draft. Replace the placeholder address below.
  const BUSINESS_EMAIL = "kulindus.86@gmail.com"; // Temporary email — replace before publishing
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      if (BUSINESS_EMAIL === "your-business-email@example.com") {
        feedback.style.display = "block";
        feedback.textContent = "The form is ready, but the official Brand Pulse email address has not been added yet. Update BUSINESS_EMAIL in js/main.js before publishing.";
        return;
      }

      const data = new FormData(form);
      const subject = encodeURIComponent(`Brand Pulse website enquiry — ${data.get("name")}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nBusiness: ${data.get("business") || "Not provided"}\nService: ${data.get("service")}\nInterested package: ${data.get("package") || "Not selected"}\n\nProject details:\n${data.get("message")}`
      );
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
      feedback.style.display = "block";
      feedback.textContent = "Your email application should open with the enquiry details. Please review and send the email.";
    });
  }

  // Back-to-top control.
  const backToTop = document.getElementById("backToTop");
  const updateBackToTop = () => backToTop.classList.toggle("visible", window.scrollY > 500);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
