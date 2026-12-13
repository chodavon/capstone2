/* Grand Testing Digital Solution — site behaviour */
(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};
  var brand = config.brand || {};
  var contact = config.contact || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function navLabel(isOpen) {
    if (window.gtI18n && window.gtI18n.navToggle) return window.gtI18n.navToggle(isOpen);
    return isOpen ? "Close" : "Menu";
  }

  function dyn(key, vars) {
    if (window.gtI18n && window.gtI18n.dyn) return window.gtI18n.dyn(key, vars);
    return key.replace(/\{(\w+)\}/g, function (match, name) {
      return vars && vars[name] !== undefined ? String(vars[name]) : match;
    });
  }

  /* ---------------------------------------------------------
     Brand and contact details
  --------------------------------------------------------- */
  document.querySelectorAll("[data-brand]").forEach(function (element) {
    var key = element.getAttribute("data-brand");
    if (brand[key]) element.textContent = brand[key];
  });

  if (brand.name) {
    document.title = brand.name + " — Security awareness training & penetration testing in Cambodia";
  }

  var brandLinks = document.querySelectorAll(".brand");
  brandLinks.forEach(function (link, index) {
    if (!brand.name) return;
    link.setAttribute(
      "aria-label",
      index === 0 ? brand.name + " home" : brand.name + " — back to top"
    );
  });

  var contactEmail = contact.email || "";
  var contactTelegram = contact.telegramLabel || "";
  var contactTelegramUrl = contact.telegramUrl || "";

  document.querySelectorAll('[data-contact="email"]').forEach(function (element) {
    element.textContent = contactEmail;
  });
  document.querySelectorAll('[data-contact="telegram"]').forEach(function (element) {
    element.textContent = contactTelegram;
  });
  document.querySelectorAll('[data-contact="location"]').forEach(function (element) {
    if (contact.location) element.textContent = contact.location;
  });
  document.querySelectorAll('[data-contact="email-link"]').forEach(function (link) {
    if (contactEmail) {
      link.setAttribute("href", "mailto:" + contactEmail);
    } else {
      link.removeAttribute("href");
    }
  });
  document.querySelectorAll('[data-contact="telegram-link"]').forEach(function (link) {
    if (contactTelegramUrl) {
      link.setAttribute("href", contactTelegramUrl);
    } else {
      link.removeAttribute("href");
    }
  });

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Header
  --------------------------------------------------------- */
  var header = document.getElementById("site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var navToggleText = navToggle ? navToggle.querySelector(".nav-toggle-text") : null;
  var mobileQuery = window.matchMedia("(max-width: 920px)");
  var pageMain = document.getElementById("main");
  var pageFooter = document.querySelector(".site-footer");

  function setPageInert(isInert) {
    [pageMain, pageFooter].forEach(function (element) {
      if (!element) return;
      if (isInert) {
        element.setAttribute("inert", "");
      } else {
        element.removeAttribute("inert");
      }
    });
  }

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  function closeNav(returnFocus) {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
    document.documentElement.classList.remove("nav-open");
    setPageInert(false);
    if (navToggleText) navToggleText.textContent = navLabel(false);
    if (returnFocus) navToggle.focus();
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      document.body.classList.toggle("nav-open", !isOpen);
      document.documentElement.classList.toggle("nav-open", !isOpen);
      setPageInert(!isOpen);
      if (navToggleText) navToggleText.textContent = navLabel(!isOpen);
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (mobileQuery.matches) closeNav(false);
      });
    });

    document.addEventListener("click", function (event) {
      if (navToggle.getAttribute("aria-expanded") !== "true") return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        closeNav(true);
      }
    });

    if (mobileQuery.addEventListener) {
      mobileQuery.addEventListener("change", function (event) {
        if (!event.matches) closeNav(false);
      });
    } else if (mobileQuery.addListener) {
      mobileQuery.addListener(function (event) {
        if (!event.matches) closeNav(false);
      });
    }
  }

  /* ---------------------------------------------------------
     Reading progress and section spy
  --------------------------------------------------------- */
  var progressFill = document.querySelector(".scroll-progress span");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
  var spySections = navLinks
    .map(function (link) {
      var target = link.getAttribute("href");
      return target && target.length > 1 ? document.querySelector(target) : null;
    })
    .filter(Boolean);

  function setActiveNav(activeId) {
    navLinks.forEach(function (link) {
      var isActive = Boolean(activeId) && link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateReadingProgress() {
    if (!progressFill) return;
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progressFill.style.transform = "scaleX(" + ratio + ")";

    if (window.scrollY < 160) setActiveNav(null);
  }

  updateReadingProgress();
  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress);

  if ("IntersectionObserver" in window && spySections.length) {
    var spyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

    spySections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------
     Reveal on scroll
  --------------------------------------------------------- */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------------------------------------------------------
     Phishing example
  --------------------------------------------------------- */
  var flagButtons = Array.prototype.slice.call(document.querySelectorAll("[data-flag-button]"));
  var flagCount = document.getElementById("flag-count");
  var flagStatus = document.getElementById("flag-status");
  var revealFlagsButton = document.getElementById("reveal-flags");
  var resetFlagsButton = document.getElementById("reset-flags");
  var openFlags = new Set();

  function syncFlagUI() {
    if (flagCount) flagCount.textContent = String(openFlags.size);

    if (revealFlagsButton) {
      revealFlagsButton.textContent = dyn(
        openFlags.size === flagButtons.length ? "Hide all {n}" : "Reveal all {n}",
        { n: flagButtons.length }
      );
    }
  }

  function setFlag(name, isOpen, announce) {
    var button = document.querySelector('[data-flag-button="' + name + '"]');
    var mark = document.querySelector('mark[data-flag="' + name + '"]');
    if (!button) return;

    var detailId = button.getAttribute("aria-controls");
    var detail = detailId ? document.getElementById(detailId) : null;

    button.setAttribute("aria-expanded", String(isOpen));
    if (detail) detail.hidden = !isOpen;
    if (mark) mark.classList.toggle("is-flagged", isOpen);

    if (isOpen) {
      openFlags.add(name);
    } else {
      openFlags.delete(name);
    }

    syncFlagUI();

    if (announce && flagStatus) {
      var label = button.children[1] ? button.children[1].textContent : "Red flag";
      var number = button.children[0] ? button.children[0].textContent : "";
      flagStatus.textContent = dyn(isOpen ? "Revealed red flag {n}: " : "Hidden red flag {n}: ", { n: number }) + label;
    }
  }

  flagButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var name = button.getAttribute("data-flag-button");
      var isOpen = button.getAttribute("aria-expanded") === "true";
      setFlag(name, !isOpen, true);
    });
  });

  if (revealFlagsButton) {
    revealFlagsButton.addEventListener("click", function () {
      var allOpen = openFlags.size === flagButtons.length;
      flagButtons.forEach(function (button) {
        setFlag(button.getAttribute("data-flag-button"), !allOpen, false);
      });
      if (flagStatus) {
        flagStatus.textContent = allOpen
          ? dyn("All red flags hidden.")
          : dyn("All {n} red flags revealed.", { n: flagButtons.length });
      }
      syncFlagUI();
    });
  }

  if (resetFlagsButton) {
    resetFlagsButton.addEventListener("click", function () {
      flagButtons.forEach(function (button) {
        setFlag(button.getAttribute("data-flag-button"), false, false);
      });
      if (flagStatus) flagStatus.textContent = dyn("Reset. All red flags hidden.");
      syncFlagUI();
    });
  }

  /* Keep runtime-built flag text in the active language. */
  document.addEventListener("languagechange", function () {
    syncFlagUI();
    if (flagStatus) flagStatus.textContent = "";
    if (copyStatus) copyStatus.textContent = "";
  });

  syncFlagUI();

  /* ---------------------------------------------------------
     Package finder
  --------------------------------------------------------- */
  var finderForm = document.getElementById("finder-form");
  var finderResult = document.getElementById("finder-result");
  var finderTitle = document.getElementById("finder-result-title");
  var finderPrice = document.getElementById("finder-result-price");
  var finderCopy = document.getElementById("finder-result-copy");
  var finderLink = document.getElementById("finder-result-link");
  var finderReset = document.getElementById("finder-reset");

  var recommendations = {
    baseline: {
      title: "Baseline Check",
      price: "$300–$500 USD",
      copy: "A short check will show where you stand before you commit to a full test. It is the smallest sensible first step.",
      packageName: "Baseline Check"
    },
    pentest: {
      title: "Focused Penetration Test",
      price: "$1,800–$4,200 USD",
      copy: "We will confirm the target and test window, then send a written quote. The report ends with fixes your team can act on.",
      packageName: "Focused Penetration Test"
    },
    awareness: {
      title: "Awareness Starter",
      price: "$120–$250 USD",
      copy: "We will size the session to your team and agree one safe phishing campaign. No blaming anyone who clicks.",
      packageName: "Awareness Starter"
    },
    awarenessLite: {
      title: "Awareness Lite",
      price: "$25 USD / person",
      copy: "A monthly plan for up to 10 users: a short video library, a monthly quiz, and a plain progress report.",
      packageName: "Awareness Lite"
    },
    awarenessTeam: {
      title: "Awareness Team",
      price: "$60 USD / person",
      copy: "Everything in Lite, plus one online session every quarter so the habit keeps going.",
      packageName: "Awareness Team"
    },
    awarenessBusiness: {
      title: "Awareness Business",
      price: "$120 USD / person",
      copy: "Everything in Team, plus a phishing simulation twice a year and an annual refresher.",
      packageName: "Awareness Business"
    },
    partner: {
      title: "Security Partner",
      price: "$250–$500 USD / person",
      copy: "We will review your current setup and propose a small monthly scope: scans, policy help, and a few hours of advice.",
      packageName: "Security Partner"
    }
  };

  function getRecommendation(concern, timing, team) {
    if (concern === "ongoing") return recommendations.partner;
    if (concern === "people") {
      if (team === "small") return recommendations.awarenessLite;
      if (team === "medium") return recommendations.awareness;
      return recommendations.awarenessBusiness;
    }
    if (timing === "exploring") return recommendations.baseline;
    return recommendations.pentest;
  }

  function scrollToElement(element, focusTarget) {
    if (!element) return;
    var behaviour = reduceMotion.matches ? "auto" : "smooth";
    element.scrollIntoView({ behavior: behaviour, block: "center" });
    if (focusTarget) {
      try {
        focusTarget.focus({ preventScroll: true });
      } catch (error) {
        focusTarget.focus();
      }
    }
  }

  if (finderForm && finderResult) {
    finderForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!finderForm.reportValidity()) return;

      var data = new FormData(finderForm);
      var concern = data.get("concern");
      var timing = data.get("timing");
      var team = data.get("team");
      var recommendation = getRecommendation(concern, timing, team);

      finderTitle.textContent = recommendation.title;
      finderPrice.textContent = recommendation.price;
      finderCopy.textContent = recommendation.copy;

      finderLink.setAttribute("data-package", recommendation.packageName);
      finderResult.hidden = false;
      finderResult.tabIndex = -1;

      if (window.gtI18n) window.gtI18n.refresh();

      window.requestAnimationFrame(function () {
        scrollToElement(finderResult, finderResult);
      });
    });
  }

  if (finderReset && finderForm && finderResult) {
    finderReset.addEventListener("click", function () {
      finderResult.hidden = true;
      finderForm.reset();
      var firstInput = finderForm.querySelector("input");
      scrollToElement(finderForm, firstInput);
    });
  }

  /* ---------------------------------------------------------
     Newsroom briefings
  --------------------------------------------------------- */
  var docketButtons = Array.prototype.slice.call(document.querySelectorAll("[data-briefing]"));

  function activateBriefing(index, moveFocus) {
    if (!docketButtons.length) return;

    var nextIndex = Math.max(0, Math.min(index, docketButtons.length - 1));

    docketButtons.forEach(function (button, buttonIndex) {
      var isActive = buttonIndex === nextIndex;
      var panelId = button.getAttribute("aria-controls");
      var panel = panelId ? document.getElementById(panelId) : null;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;

      if (panel) panel.hidden = !isActive;
    });

    if (moveFocus) docketButtons[nextIndex].focus();
  }

  docketButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      activateBriefing(index, false);
    });

    button.addEventListener("keydown", function (event) {
      var nextIndex = null;

      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % docketButtons.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + docketButtons.length) % docketButtons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = docketButtons.length - 1;
      }

      if (nextIndex === null) return;
      event.preventDefault();
      activateBriefing(nextIndex, true);
    });
  });

  /* ---------------------------------------------------------
     Contact brief
  --------------------------------------------------------- */
  var contactForm = document.getElementById("contact-form");
  var formError = document.getElementById("form-error");
  var briefResult = document.getElementById("brief-result");
  var briefText = document.getElementById("brief-text");
  var briefEmail = document.getElementById("brief-email");
  var copyBriefButton = document.getElementById("copy-brief");
  var copyStatus = document.getElementById("copy-status");
  var editBriefButton = document.getElementById("edit-brief");
  var serviceSelect = document.getElementById("service");
  var messageField = document.getElementById("message");
  var nameField = document.getElementById("name");

  function showContactForm() {
    if (!contactForm || !briefResult) return;
    contactForm.hidden = false;
    briefResult.hidden = true;
  }

  function selectPackage(packageName) {
    if (!packageName || !serviceSelect) return;
    showContactForm();

    var hasOption = Array.prototype.some.call(serviceSelect.options, function (option) {
      return option.value === packageName || option.text === packageName;
    });

    if (hasOption) {
      serviceSelect.value = packageName;
      if (messageField && !messageField.value) {
        messageField.placeholder = dyn(
          "I would like to know more about {pkg}. For example: one public website, 15 staff, and a client audit in June.",
          { pkg: packageName }
        );
      }
    }
  }

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("[data-package]") : null;
    if (!link) return;
    selectPackage(link.getAttribute("data-package"));
  });

  function buildBrief(data) {
    var name = String(data.get("name") || "").trim();
    var reach = String(data.get("reach") || "").trim();
    var organisation = String(data.get("organisation") || "").trim();
    var service = String(data.get("service") || "").trim();
    var message = String(data.get("message") || "").trim();

    var lines = [
      dyn("Hello {brand},", { brand: brand.name || "Grand Testing Digital Solution" }),
      "",
      dyn("I would like to ask about: {service}", { service: service }),
      dyn("Name: {name}", { name: name }),
      dyn("Email or phone: {reach}", { reach: reach })
    ];

    if (organisation) lines.push(dyn("Organisation: {org}", { org: organisation }));

    lines.push("", dyn("What should we know?"), message, "", dyn("Sent from the website brief builder."));

    return {
      subject: dyn("Security enquiry: {service}", { service: service }) + (organisation ? " — " + organisation : ""),
      body: lines.join("\n")
    };
  }

  function focusBrief() {
    if (!briefResult) return;
    briefResult.tabIndex = -1;
    window.requestAnimationFrame(function () {
      scrollToElement(briefResult, briefResult);
    });
  }

  if (contactForm && briefResult && briefText) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (formError) formError.hidden = true;

      contactForm.querySelectorAll("[aria-invalid]").forEach(function (field) {
        field.removeAttribute("aria-invalid");
      });

      if (!contactForm.checkValidity()) {
        if (formError) formError.hidden = false;
        var firstInvalid = contactForm.querySelector(":invalid");
        if (firstInvalid) {
          firstInvalid.setAttribute("aria-invalid", "true");
          firstInvalid.focus();
        }
        return;
      }

      var brief = buildBrief(new FormData(contactForm));
      briefText.value = brief.body;

      if (briefEmail) {
        var address = contactEmail || "";
        briefEmail.setAttribute(
          "href",
          "mailto:" + address + "?subject=" + encodeURIComponent(brief.subject) + "&body=" + encodeURIComponent(brief.body)
        );
      }

      contactForm.hidden = true;
      briefResult.hidden = false;
      if (copyStatus) copyStatus.textContent = "";
      focusBrief();
    });

    contactForm.addEventListener("input", function (event) {
      if (formError) formError.hidden = true;
      if (event.target && event.target.hasAttribute("aria-invalid")) {
        event.target.removeAttribute("aria-invalid");
      }
    });

    contactForm.addEventListener("change", function (event) {
      if (formError) formError.hidden = true;
      if (event.target && event.target.hasAttribute("aria-invalid")) {
        event.target.removeAttribute("aria-invalid");
      }
    });
  }

  if (copyBriefButton && briefText) {
    copyBriefButton.addEventListener("click", function () {
      var text = briefText.value;

      function copied() {
        if (copyStatus) copyStatus.textContent = dyn("Copied. Paste it into your email or chat app.");
      }

      function fallbackCopy() {
        briefText.focus();
        briefText.select();
        try {
          document.execCommand("copy");
          copied();
        } catch (error) {
          if (copyStatus) copyStatus.textContent = dyn("Could not copy automatically. Select the text and copy it.");
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  if (editBriefButton && contactForm && briefResult) {
    editBriefButton.addEventListener("click", function () {
      showContactForm();
      if (nameField) {
        try {
          nameField.focus({ preventScroll: true });
        } catch (error) {
          nameField.focus();
        }
      }
    });
  }
})();
