(function () {
  var defaultLanguage = "en";
  var storageKey = "nornsPrivacyLanguage";
  var supportedLanguages = ["en", "zh"];
  var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-lang]"));
  var panels = Array.prototype.slice.call(document.querySelectorAll("[data-language-panel]"));
  var pageTitle = document.querySelector("[data-i18n='pageTitle']");

  function getStoredLanguage() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  }

  function storeLanguage(language) {
    try {
      window.localStorage.setItem(storageKey, language);
    } catch (error) {
      return;
    }
  }

  function isSupported(language) {
    return supportedLanguages.indexOf(language) !== -1;
  }

  function setLanguage(language) {
    var nextLanguage = isSupported(language) ? language : defaultLanguage;

    document.documentElement.lang = nextLanguage === "zh" ? "zh-CN" : "en";

    if (pageTitle) {
      pageTitle.textContent = nextLanguage === "zh" ? "隐私政策" : "Privacy Policy";
    }

    panels.forEach(function (panel) {
      var isActive = panel.getAttribute("data-language-panel") === nextLanguage;
      panel.hidden = !isActive;
      panel.classList.toggle("is-hidden", !isActive);
    });

    buttons.forEach(function (button) {
      var isActive = button.getAttribute("data-lang") === nextLanguage;
      button.setAttribute("aria-pressed", String(isActive));
    });

    storeLanguage(nextLanguage);
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-lang"));
    });
  });

  setLanguage(getStoredLanguage() || defaultLanguage);
})();
