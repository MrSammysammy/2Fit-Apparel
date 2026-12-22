/* =========================
   2Fit Apparel Main JS
========================= */

/* =========================
   Loader Display Decision
========================= */

(function () {
  // The early inline check prevents a loader flash during internal navigation.
  const shouldSkipLoader = document.documentElement.classList.contains("skip-loader");
  window.shouldSkipLoader = shouldSkipLoader;

  if (shouldSkipLoader) {
    document.documentElement.classList.add("skip-loader");
    document.body.classList.add("site-loaded");
    document.body.classList.add("page-ready");

    const siteLoader = document.getElementById("siteLoader");

    if (siteLoader) {
      siteLoader.style.display = "none";
    }
  }


})();

/* =========================
   Luxury Loader
========================= */

window.addEventListener("load", () => {
  const siteLoader = document.getElementById("siteLoader");

  if (window.shouldSkipLoader) {
    document.body.classList.add("site-loaded");
    document.body.classList.add("page-ready");

    if (siteLoader) {
      siteLoader.style.display = "none";
    }

    return;
  }

  const minimumLoaderTime = 3000; // 3 seconds

  setTimeout(() => {
    document.body.classList.add("site-loaded");

    setTimeout(() => {
      document.body.classList.add("page-ready");

      if (siteLoader) {
        siteLoader.style.display = "none";
      }
    }, 800);
  }, minimumLoaderTime);
});

/* Fix page animation only when browser back button/cache is used */
window.addEventListener("pageshow", (event) => {
  const pageTransition = document.getElementById("pageTransition");

  if (pageTransition) {
    pageTransition.classList.remove("active");
  }

  if (event.persisted) {
    document.body.classList.add("site-loaded");
    document.body.classList.add("page-ready");

    const siteLoader = document.getElementById("siteLoader");

    if (siteLoader) {
      siteLoader.style.display = "none";
    }
  }
});

/* =========================
   Smooth Page Transition
========================= */

const pageTransition = document.getElementById("pageTransition");

const internalLinks = document.querySelectorAll("a[href]");

internalLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = link.getAttribute("href");

    if (!href || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    const targetURL = new URL(href, window.location.href);

    const isSamePage = targetURL.href === window.location.href;
    const isExternal = targetURL.hostname !== window.location.hostname;
    const isNewTab = link.getAttribute("target") === "_blank";
    const isDownload = link.hasAttribute("download");
    const isHashLink = href.startsWith("#");
    const isEmail = href.startsWith("mailto:");
    const isPhone = href.startsWith("tel:");
    const isWhatsApp = href.includes("wa.me");
    const isJavascript = href.startsWith("javascript:");

    if (
      isSamePage ||
      isExternal ||
      isNewTab ||
      isDownload ||
      isHashLink ||
      isEmail ||
      isPhone ||
      isWhatsApp ||
      isJavascript
    ) {
      return;
    }

    event.preventDefault();

    try {
      sessionStorage.setItem("skipLoader", "true");
    } catch {
      // Navigation still works with storage disabled.
    }

    if (pageTransition) {
      pageTransition.classList.add("active");
    }

    setTimeout(() => {
      window.location.href = href;
    }, 650);
  });
});

/* =========================
   Mobile Navigation
========================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  const setMenuOpen = (isOpen) => {
    navLinks.classList.toggle("show", isOpen);
    menuBtn.textContent = isOpen ? "✕" : "☰";
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  setMenuOpen(navLinks.classList.contains("show"));

  menuBtn.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("show"));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("show")) {
      setMenuOpen(false);
      menuBtn.focus();
    }
  });

  const navItems = navLinks.querySelectorAll("a");

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuOpen(false);
    });
  });
}

/* =========================
   Scroll Reveal Animation
========================= */

const revealElements = [
  ".highlight-card",
  ".split-image",
  ".split-content",
  ".section-heading",
  ".product-card",
  ".service-card",
  ".process-card",
  ".value-card",
  ".catalogue-card",
  ".notice-section",
  ".mission-card",
  ".brand-promise-section",
  ".booking-form-wrap",
  ".booking-side-card",
  ".contact-card",
  ".contact-form-content",
  ".contact-form-wrap",
  ".faq-card",
  ".cta-section"
];

revealElements.forEach((selector) => {
  const elements = document.querySelectorAll(selector);

  elements.forEach((element, index) => {
    element.classList.add("reveal");

    const delayClass = `reveal-delay-${(index % 4) + 1}`;
    element.classList.add(delayClass);
  });
});

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -60px 0px"
};

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("show");
  });
}

/* =========================
   Interactive Product Catalogue
========================= */

(() => {
  const dataElement = document.getElementById("catalogueData");
  if (!dataElement) return;

  const products = JSON.parse(dataElement.textContent);
  const productsByCode = new Map(products.map((product) => [product.code, product]));
  const cards = [...document.querySelectorAll(".catalogue-card")];
  const filters = [...document.querySelectorAll(".filter-btn")];
  const search = document.getElementById("catalogueSearch");
  const count = document.getElementById("catalogueCount");
  const empty = document.getElementById("catalogueEmpty");
  const dialog = document.getElementById("productDialog");
  const preview = document.getElementById("imagePreview");
  const mainImage = document.getElementById("productImage");
  const previewImage = document.getElementById("previewImage");
  const thumbnails = document.getElementById("productThumbnails");
  const galleryCaption = document.getElementById("galleryCaption");
  const previewCaption = document.getElementById("previewCaption");
  const previewButton = document.getElementById("openPreview");
  const enquiry = document.getElementById("productWhatsApp");
  const previous = document.getElementById("previousImage");
  const next = document.getElementById("nextImage");
  const previewPrevious = document.getElementById("previewPrevious");
  const previewNext = document.getElementById("previewNext");
  let category = "all";
  let selectedProduct = null;
  let imageIndex = 0;
  let opener = null;

  function applyFilters() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const product = productsByCode.get(card.dataset.product);
      const matches = (category === "all" || product.key === category) &&
        (product.name.toLowerCase().includes(query) || product.code.toLowerCase().includes(query));
      card.hidden = !matches;
      if (matches) {
        visible += 1;
        // Previously hidden results must not depend on a new observer event.
        card.classList.add("show");
      }
    });
    filters.forEach((button) => {
      const active = button.dataset.filter === category;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    count.textContent = visible + (visible === 1 ? " piece" : " pieces") + " · " + products.length + " in the collection";
    empty.hidden = visible !== 0;
  }

  filters.forEach((button) => button.addEventListener("click", () => {
    category = button.dataset.filter;
    applyFilters();
  }));
  search.addEventListener("input", applyFilters);
  document.getElementById("clearCatalogue").addEventListener("click", () => {
    category = "all";
    search.value = "";
    applyFilters();
    search.focus();
  });

  function setImage(index) {
    const images = selectedProduct.images;
    imageIndex = (index + images.length) % images.length;
    const [path, label] = images[imageIndex];
    const src = "images/products/" + path;
    const alt = selectedProduct.name + " — " + label;
    mainImage.src = src;
    mainImage.alt = alt;
    galleryCaption.textContent = (imageIndex + 1) + " / " + images.length + " · " + label;
    previewButton.setAttribute("aria-label", "Open full-screen preview: " + alt);
    [...thumbnails.children].forEach((button, index) => {
      button.setAttribute("aria-pressed", String(index === imageIndex));
    });
    [previous, next, previewPrevious, previewNext].forEach((button) => {
      button.disabled = images.length < 2;
    });
    if (preview.open) updatePreview();
  }

  function updatePreview() {
    previewImage.src = mainImage.src;
    previewImage.alt = mainImage.alt;
    previewCaption.textContent = galleryCaption.textContent;
  }

  function openProduct(code, trigger) {
    selectedProduct = productsByCode.get(code);
    if (!selectedProduct) return;
    opener = trigger;
    document.getElementById("productTitle").textContent = selectedProduct.name;
    document.getElementById("productCategory").textContent = selectedProduct.category;
    document.getElementById("productReference").textContent = selectedProduct.code;
    document.getElementById("productDescription").textContent = selectedProduct.description;
    document.getElementById("productColours").textContent = selectedProduct.colours;
    document.getElementById("collageNote").hidden = !selectedProduct.images.some(([path]) => path.endsWith("/colours.webp"));
    enquiry.href = trigger.closest(".catalogue-card").querySelector(".product-enquiry").href;
    enquiry.setAttribute("aria-label", "Enquire on WhatsApp about " + selectedProduct.name + ", reference " + selectedProduct.code);

    thumbnails.replaceChildren();
    selectedProduct.images.forEach(([path, label], index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "product-thumbnail";
      button.setAttribute("aria-label", "Show " + label);
      button.setAttribute("aria-pressed", "false");
      const image = document.createElement("img");
      image.src = "images/products/" + path;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      button.append(image);
      button.addEventListener("click", () => setImage(index));
      thumbnails.append(button);
    });
    setImage(0);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("catalogue-dialog-open");
  }

  document.querySelectorAll(".product-open").forEach((button) => {
    button.addEventListener("click", () => openProduct(button.dataset.product, button));
  });
  const requestedCode = new URLSearchParams(window.location.search).get("product");
  const featuredTrigger = [...document.querySelectorAll(".catalogue-link.product-open")]
    .find((button) => button.dataset.product === requestedCode);
  if (featuredTrigger) {
    const showFeatured = () => {
      featuredTrigger.closest(".catalogue-card").scrollIntoView({ block: "center", behavior: "instant" });
      openProduct(requestedCode, featuredTrigger);
    };
    if (window.shouldSkipLoader) showFeatured();
    else {
      const ready = new MutationObserver(() => {
        if (!document.body.classList.contains("page-ready")) return;
        ready.disconnect();
        showFeatured();
      });
      ready.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  previous.addEventListener("click", () => setImage(imageIndex - 1));
  next.addEventListener("click", () => setImage(imageIndex + 1));
  previewPrevious.addEventListener("click", () => setImage(imageIndex - 1));
  previewNext.addEventListener("click", () => setImage(imageIndex + 1));
  previewButton.addEventListener("click", () => {
    document.getElementById("previewTitle").textContent = selectedProduct.name + " · " + selectedProduct.code;
    updatePreview();
    preview.showModal();
  });
  document.getElementById("closeProduct").addEventListener("click", () => dialog.close());
  document.getElementById("closePreview").addEventListener("click", () => preview.close());

  // Native modal dialogs keep background content inert and contain keyboard focus.
  // Stop Escape propagation so the mobile navigation does not steal focus.
  [dialog, preview].forEach((modal) => {
    modal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        return; // Native cancel closes only the topmost dialog.
      }
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const steps = { ArrowLeft: imageIndex - 1, ArrowRight: imageIndex + 1, Home: 0, End: selectedProduct.images.length - 1 };
      if (Object.prototype.hasOwnProperty.call(steps, event.key)) {
        event.preventDefault();
        setImage(steps[event.key]);
      }
    });
    modal.addEventListener("click", (event) => {
      const rect = modal.getBoundingClientRect();
      if (event.target === modal &&
          (event.clientX < rect.left || event.clientX > rect.right ||
           event.clientY < rect.top || event.clientY > rect.bottom)) modal.close();
    });
  });
  preview.addEventListener("close", () => {
    if (dialog.open) previewButton.focus({ preventScroll: true });
  });
  dialog.addEventListener("close", () => {
    if (preview.open) preview.close();
    document.body.classList.remove("catalogue-dialog-open");
    if (opener && !opener.closest("[hidden]")) opener.focus({ preventScroll: true });
  });
})();

/* =========================
   Booking Form to WhatsApp
========================= */

function openWhatsAppRequest(url) {
  // Opening a tab cannot confirm delivery; retain the form for retrying.
  try {
    if (window.open(url, "_blank")) {
      return;
    }
  } catch (error) {
    // Keep the entered details when the browser refuses to open WhatsApp.
  }

  alert("WhatsApp could not be opened. Your details are still in the form. Please allow pop-ups and try again.");
}

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const phoneNumber = document.getElementById("phoneNumber").value.trim();
    const emailAddress = document.getElementById("emailAddress").value.trim();
    const serviceType = document.getElementById("serviceType").value;
    const preferredDate = document.getElementById("preferredDate").value;
    const preferredTime = document.getElementById("preferredTime").value;
    const size = document.getElementById("size").value;
    const budget = document.getElementById("budget").value.trim();
    const requestDetails = document.getElementById("requestDetails").value.trim();

    if (!fullName || !phoneNumber || !serviceType || !requestDetails) {
      alert("Please fill in all required fields before submitting.");
      return;
    }

    const message = `
Hello 2Fit Apparel,

I would like to make a booking/request.

Full Name: ${fullName}
Phone Number: ${phoneNumber}
Email: ${emailAddress || "Not provided"}
Booking Type: ${serviceType}
Preferred Date: ${preferredDate || "Not specified"}
Preferred Time: ${preferredTime || "Not specified"}
Preferred Size: ${size || "Not specified"}
Estimated Budget: ${budget || "Not specified"}

Request Details:
${requestDetails}
    `;

    const whatsappNumber = "2348035097720";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    openWhatsAppRequest(whatsappURL);
  });
}

/* =========================
   Contact Form to WhatsApp
========================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const messageText = document.getElementById("message").value.trim();

    if (!name || !phone || !subject || !messageText) {
      alert("Please fill in all required fields before sending your message.");
      return;
    }

    const message = `
Hello 2Fit Apparel,

I would like to make an enquiry.

Full Name: ${name}
Phone Number: ${phone}
Email: ${email || "Not provided"}
Enquiry Type: ${subject}

Message:
${messageText}
    `;

    const whatsappNumber = "2348035097720";
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    openWhatsAppRequest(whatsappURL);
  });
}
