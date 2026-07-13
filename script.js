
(function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const label = toggleBtn.querySelector('[data-label]');

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      toggleBtn.setAttribute('aria-pressed', 'true');
      toggleBtn.setAttribute('aria-label', 'Switch to light mode');
      label.textContent = 'Dark';
    } else {
      root.removeAttribute('data-theme');
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
      label.textContent = 'Light';
    }
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');

  toggleBtn.addEventListener('click', function () {
    const isDark = root.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });
})();


(function initForm() {
  const form = document.getElementById('contact-form');
  const successMessage = document.getElementById('form-success');

  const fields = {
    name: {
      input: document.getElementById('name'),
      wrapper: document.getElementById('name').closest('.field'),
      error: document.getElementById('name-error'),
      validate: function (value) {
        return value.trim().length > 0 ? '' : 'Enter your name.';
      }
    },
    email: {
      input: document.getElementById('email'),
      wrapper: document.getElementById('email').closest('.field'),
      error: document.getElementById('email-error'),
      validate: function (value) {
        const trimmed = value.trim();
        if (trimmed.length === 0) return 'Enter your email.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(trimmed) ? '' : 'Enter a valid email address.';
      }
    },
    message: {
      input: document.getElementById('message'),
      wrapper: document.getElementById('message').closest('.field'),
      error: document.getElementById('message-error'),
      validate: function (value) {
        return value.trim().length > 0 ? '' : 'Enter a message.';
      }
    }
  };

  function showError(field, message) {
    field.wrapper.classList.add('field--invalid');
    field.error.textContent = message;
  }

  function clearError(field) {
    field.wrapper.classList.remove('field--invalid');
    field.error.textContent = '';
  }

  function validateField(field) {
    const message = field.validate(field.input.value);
    if (message) {
      showError(field, message);
      return false;
    }
    clearError(field);
    return true;
  }

  Object.keys(fields).forEach(function (key) {
    const field = fields[key];

    field.input.addEventListener('blur', function () {
      validateField(field);
    });

    field.input.addEventListener('input', function () {
      if (field.wrapper.classList.contains('field--invalid')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    successMessage.classList.remove('is-visible');
    successMessage.textContent = '';

    let allValid = true;
    Object.keys(fields).forEach(function (key) {
      const valid = validateField(fields[key]);
      if (!valid) allValid = false;
    });

    if (!allValid) {
      const firstInvalid = Object.keys(fields)
        .map(function (key) { return fields[key]; })
        .find(function (field) { return field.wrapper.classList.contains('field--invalid'); });
      if (firstInvalid) firstInvalid.input.focus();
      return;
    }

    successMessage.textContent = 'Message sent — thanks for reaching out.';
    successMessage.classList.add('is-visible');
    form.reset();
  });
})();
