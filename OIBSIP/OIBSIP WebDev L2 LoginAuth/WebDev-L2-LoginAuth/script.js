// Login, registration and dashboard logic. Passwords are hashed with SHA-256 and a salt before storage.
(() => {
  'use strict';

  const USERS_KEY = 'secureauth.users';
  const SESSION_KEY = 'secureauth.session';
  const PASSWORD_MIN_LENGTH = 8;
  const USERNAME_PATTERN = /^[A-Za-z0-9_]{3,20}$/;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const REQUIRED_MESSAGE = 'This field is required.';
  const GENERIC_LOGIN_ERROR = 'Invalid credentials. Please check your username/email and password.';
  const SAVE_ERROR_MESSAGE = 'We could not save your account. Please try again.';

  const page = document.documentElement.dataset.page;
  const encoder = new TextEncoder();

  /* ---------- Small helpers ---------- */

  const $ = (id) => document.getElementById(id);

  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  function randomHex(byteLength) {
    const bytes = new Uint8Array(byteLength);
    crypto.getRandomValues(bytes);
    return toHex(bytes);
  }

  function hasWebCrypto() {
    return Boolean(window.crypto && window.crypto.subtle);
  }

  // SHA-256 of "salt:password" using crypto.subtle.digest
  async function hashPassword(password, salt) {
    const digest = await crypto.subtle.digest('SHA-256', encoder.encode(`${salt}:${password}`));
    return toHex(digest);
  }

  function redirect(url) {
    window.location.replace(url);
  }

  function formatDate(isoString, options) {
    const date = new Date(isoString);
    return Number.isNaN(date.getTime()) ? 'Unknown' : date.toLocaleString(undefined, options);
  }

  /* ---------- Storage ---------- */

  function readUsers() {
    try {
      const parsed = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Stored account data could not be read.', error);
      return [];
    }
  }

  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function readSession() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    } catch (error) {
      return null;
    }
  }

  // Returns { session, user } when the session token points at a real stored account, otherwise null.
  function getActiveSession() {
    const session = readSession();
    if (!session || typeof session.token !== 'string' || !session.token || typeof session.userId !== 'string') {
      return null;
    }
    const user = readUsers().find((candidate) => candidate.id === session.userId);
    return user ? { session, user } : null;
  }

  /* ---------- Validation ---------- */

  const validators = {
    fullName(value) {
      if (value.length < 2) return 'Please enter your full name (at least 2 characters).';
      if (value.length > 60) return 'Full name must be 60 characters or fewer.';
      return '';
    },
    username(value) {
      return USERNAME_PATTERN.test(value) ? '' : 'Use 3-20 letters, numbers or underscores.';
    },
    email(value) {
      return EMAIL_PATTERN.test(value) ? '' : 'Please enter a valid email address.';
    },
    password(value) {
      if (value.length < PASSWORD_MIN_LENGTH) {
        return `Password must be at least ${PASSWORD_MIN_LENGTH} characters long.`;
      }
      if (!/\d/.test(value)) return 'Password must contain at least one number.';
      return '';
    },
  };

  function findDuplicate(username, email) {
    const users = readUsers();
    const lowerUsername = username.toLowerCase();
    if (users.some((user) => user.username.toLowerCase() === lowerUsername)) {
      return { field: 'username', message: 'That username is already taken. Please choose another one.' };
    }
    if (users.some((user) => user.email === email)) {
      return { field: 'email', message: 'An account with this email already exists. Try logging in instead.' };
    }
    return null;
  }

  /* ---------- UI helpers ---------- */

  function showAlert(element, message, variant = 'error') {
    element.className = `alert alert-${variant}`;
    element.textContent = message;
    element.hidden = false;
  }

  function clearAlert(element) {
    element.textContent = '';
    element.hidden = true;
  }

  function setFieldError(input, message) {
    const errorElement = $(`${input.id}-error`);
    input.classList.toggle('is-invalid', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  function setSubmitting(form, isBusy) {
    const button = form.querySelector('button[type="submit"]');
    if (!button.dataset.label) {
      button.dataset.label = button.textContent.trim();
    }
    button.disabled = isBusy;
    button.textContent = isBusy ? 'Please wait...' : button.dataset.label;
  }

  function setPasswordVisibility(button, reveal) {
    const input = $(button.dataset.toggle);
    input.type = reveal ? 'text' : 'password';
    button.textContent = reveal ? 'Hide' : 'Show';
    button.setAttribute('aria-pressed', String(reveal));
    button.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
  }

  /* ---------- Route guard ---------- */

  // Runs as soon as the script executes, before the protected content is revealed.
  if (page === 'dashboard' && !getActiveSession()) {
    redirect('index.html');
  }

  /* ---------- Login & registration page ---------- */

  function initAuth() {
    if (getActiveSession()) {
      redirect('dashboard.html');
      return;
    }

    const loginTab = $('tab-login');
    const registerTab = $('tab-register');
    const loginForm = $('login-form');
    const registerForm = $('register-form');
    const loginAlert = $('login-alert');
    const registerAlert = $('register-alert');
    const loginIdentifier = $('login-identifier');
    const loginPassword = $('login-password');
    const titleElement = $('auth-title');
    const subtitleElement = $('auth-subtitle');
    const ruleLength = $('rule-length');
    const ruleNumber = $('rule-number');

    const registerFields = {
      fullName: $('reg-fullname'),
      username: $('reg-username'),
      email: $('reg-email'),
      password: $('reg-password'),
      confirmPassword: $('reg-confirm'),
    };

    const COPY = {
      login: {
        title: 'Log in',
        subtitle: 'Enter your username or email and password.',
      },
      register: {
        title: 'Create your account',
        subtitle: 'Fill in the details below.',
      },
    };

    /* Mode switching (tabs + inline links) */

    function setMode(mode) {
      const isLogin = mode === 'login';
      loginTab.classList.toggle('is-active', isLogin);
      registerTab.classList.toggle('is-active', !isLogin);
      loginTab.setAttribute('aria-selected', String(isLogin));
      registerTab.setAttribute('aria-selected', String(!isLogin));
      loginTab.tabIndex = isLogin ? 0 : -1;
      registerTab.tabIndex = isLogin ? -1 : 0;
      loginForm.hidden = !isLogin;
      registerForm.hidden = isLogin;
      titleElement.textContent = COPY[mode].title;
      subtitleElement.textContent = COPY[mode].subtitle;
    }

    [loginTab, registerTab].forEach((tab) => {
      tab.addEventListener('click', () => setMode(tab.dataset.mode));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          const next = tab === loginTab ? registerTab : loginTab;
          next.focus();
          setMode(next.dataset.mode);
        }
      });
    });

    document.querySelectorAll('.link-btn[data-mode]').forEach((link) => {
      link.addEventListener('click', () => {
        setMode(link.dataset.mode);
        (link.dataset.mode === 'login' ? loginIdentifier : registerFields.fullName).focus();
      });
    });

    /* Show / hide password toggles */

    document.querySelectorAll('.toggle-password').forEach((button) => {
      button.addEventListener('click', () => {
        const reveal = button.getAttribute('aria-pressed') !== 'true';
        setPasswordVisibility(button, reveal);
        $(button.dataset.toggle).focus();
      });
    });

    /* Live password rule checklist */

    function updatePasswordRules(password) {
      ruleLength.classList.toggle('is-met', password.length >= PASSWORD_MIN_LENGTH);
      ruleNumber.classList.toggle('is-met', /\d/.test(password));
    }

    /* Registration validation */

    function getRegisterValues() {
      return {
        fullName: registerFields.fullName.value.trim(),
        username: registerFields.username.value.trim(),
        email: registerFields.email.value.trim().toLowerCase(),
        password: registerFields.password.value,
        confirmPassword: registerFields.confirmPassword.value,
      };
    }

    function getRegisterErrors(values) {
      return {
        fullName: values.fullName ? validators.fullName(values.fullName) : REQUIRED_MESSAGE,
        username: values.username ? validators.username(values.username) : REQUIRED_MESSAGE,
        email: values.email ? validators.email(values.email) : REQUIRED_MESSAGE,
        password: values.password ? validators.password(values.password) : REQUIRED_MESSAGE,
        confirmPassword: values.confirmPassword
          ? (values.confirmPassword === values.password ? '' : 'Passwords do not match.')
          : REQUIRED_MESSAGE,
      };
    }

    const touchedFields = new Set();

    function validateField(name) {
      const errors = getRegisterErrors(getRegisterValues());
      setFieldError(registerFields[name], errors[name]);
      return errors[name];
    }

    Object.entries(registerFields).forEach(([name, input]) => {
      input.addEventListener('blur', () => {
        touchedFields.add(name);
        validateField(name);
      });

      input.addEventListener('input', () => {
        if (touchedFields.has(name)) {
          validateField(name);
        }
        if (name === 'password') {
          updatePasswordRules(input.value);
          if (touchedFields.has('confirmPassword')) {
            validateField('confirmPassword');
          }
        }
      });
    });

    /* Login */

    loginIdentifier.addEventListener('input', () => {
      if (loginIdentifier.classList.contains('is-invalid')) {
        setFieldError(loginIdentifier, '');
      }
    });

    loginPassword.addEventListener('input', () => {
      if (loginPassword.classList.contains('is-invalid')) {
        setFieldError(loginPassword, '');
      }
    });

    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearAlert(loginAlert);

      if (!hasWebCrypto()) {
        showAlert(loginAlert, 'Secure hashing is unavailable in this browser.');
        return;
      }

      const identifier = loginIdentifier.value.trim().toLowerCase();
      const password = loginPassword.value;
      const identifierError = identifier ? '' : 'Please enter your username or email.';
      const passwordError = password ? '' : 'Please enter your password.';

      setFieldError(loginIdentifier, identifierError);
      setFieldError(loginPassword, passwordError);

      if (identifierError) {
        loginIdentifier.focus();
        return;
      }
      if (passwordError) {
        loginPassword.focus();
        return;
      }

      setSubmitting(loginForm, true);
      try {
        const user = readUsers().find(
          (candidate) => candidate.username.toLowerCase() === identifier || candidate.email === identifier
        );

        // Hash even when no user matches, so timing does not reveal which usernames exist.
        const salt = user ? user.salt : randomHex(16);
        const attemptHash = await hashPassword(password, salt);

        if (!user || attemptHash !== user.passwordHash) {
          showAlert(loginAlert, GENERIC_LOGIN_ERROR);
          loginPassword.focus();
          return;
        }

        sessionStorage.setItem(
          SESSION_KEY,
          JSON.stringify({
            token: randomHex(32),
            userId: user.id,
            loggedInAt: new Date().toISOString(),
          })
        );
        redirect('dashboard.html');
      } catch (error) {
        console.error('Login failed unexpectedly.', error);
        showAlert(loginAlert, 'Something went wrong. Please try again.');
      } finally {
        setSubmitting(loginForm, false);
      }
    });

    /* Registration */

    registerForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      clearAlert(registerAlert);

      if (!hasWebCrypto()) {
        showAlert(registerAlert, 'Secure hashing is unavailable in this browser.');
        return;
      }

      const values = getRegisterValues();
      const errors = getRegisterErrors(values);
      let firstInvalidInput = null;

      Object.keys(registerFields).forEach((name) => {
        touchedFields.add(name);
        setFieldError(registerFields[name], errors[name]);
        if (errors[name] && !firstInvalidInput) {
          firstInvalidInput = registerFields[name];
        }
      });

      if (firstInvalidInput) {
        firstInvalidInput.focus();
        return;
      }

      const duplicate = findDuplicate(values.username, values.email);
      if (duplicate) {
        setFieldError(registerFields[duplicate.field], duplicate.message);
        showAlert(registerAlert, duplicate.message, 'warning');
        registerFields[duplicate.field].focus();
        return;
      }

      setSubmitting(registerForm, true);
      try {
        const salt = randomHex(16);
        const passwordHash = await hashPassword(values.password, salt);

        // Check again after the async hash, in case another tab registered the same details meanwhile.
        const latestDuplicate = findDuplicate(values.username, values.email);
        if (latestDuplicate) {
          setFieldError(registerFields[latestDuplicate.field], latestDuplicate.message);
          showAlert(registerAlert, latestDuplicate.message, 'warning');
          return;
        }

        const newUser = {
          id: randomHex(12),
          fullName: values.fullName,
          username: values.username,
          email: values.email,
          salt,
          passwordHash,
          createdAt: new Date().toISOString(),
        };
        writeUsers([...readUsers(), newUser]);

        registerForm.reset();
        touchedFields.clear();
        Object.keys(registerFields).forEach((name) => setFieldError(registerFields[name], ''));
        updatePasswordRules('');
        document.querySelectorAll('.toggle-password').forEach((button) => setPasswordVisibility(button, false));

        setMode('login');
        loginIdentifier.value = newUser.username;
        loginPassword.value = '';
        showAlert(loginAlert, 'Account created! Please log in with your new password.', 'success');
        loginPassword.focus();
      } catch (error) {
        console.error('Registration failed.', error);
        showAlert(registerAlert, SAVE_ERROR_MESSAGE);
      } finally {
        setSubmitting(registerForm, false);
      }
    });

    /* Disable forms when Web Crypto is missing (for example, a non-secure origin) */

    if (!hasWebCrypto()) {
      $('crypto-alert').hidden = false;
      loginForm.querySelector('button[type="submit"]').disabled = true;
      registerForm.querySelector('button[type="submit"]').disabled = true;
    }
  }

  /* ---------- Protected dashboard ---------- */

  function initDashboard() {
    const active = getActiveSession();
    if (!active) {
      redirect('index.html');
      return;
    }

    const { session, user } = active;
    const firstName = user.fullName.split(' ')[0];

    $('welcome-title').textContent = `Welcome back, ${firstName}!`;
    $('welcome-text').textContent = `You are signed in as ${user.email}.`;
    $('info-fullname').textContent = user.fullName;
    $('info-username').textContent = user.username;
    $('info-email').textContent = user.email;
    $('info-created').textContent = formatDate(user.createdAt, { year: 'numeric', month: 'long', day: 'numeric' });
    $('info-login').textContent = formatDate(session.loggedInAt, { dateStyle: 'medium', timeStyle: 'short' });

    // Session verified: reveal the page.
    document.documentElement.classList.remove('guarded');

    $('logout-btn').addEventListener('click', () => {
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch (error) {
        console.error('Could not clear the session.', error);
      }
      redirect('index.html');
    });
  }

  /* ---------- Bootstrap ---------- */

  // Re-check the guard when a page is restored from the back/forward cache after logout.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted && page === 'dashboard' && !getActiveSession()) {
      redirect('index.html');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    if (page === 'dashboard') {
      initDashboard();
    } else {
      initAuth();
    }
  });
})();
