// ========== Authentication System ==========
// Storage keys
const STORAGE_KEYS = {
  USERS: 'teachmental_users',
  CURRENT_USER: 'teachmental_current_user',
  REMEMBER_ME: 'teachmental_remember_me'
};

// Demo user for testing
const DEMO_USER = {
  email: 'demo@teachmental.com',
  password: 'demo123',
  fullName: 'Usuario Demo'
};

// ========== Utility Functions ==========
function getUsers() {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
}

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.style.display = 'flex';
  }
}

function clearError(elementId) {
  const errorElement = document.getElementById(elementId);
  if (errorElement) {
    errorElement.textContent = '';
    errorElement.style.display = 'none';
  }
}

function showAlreadyLoggedInMessage(user) {
  // Hide the login form
  const authCard = document.querySelector('.auth-card');
  if (authCard) {
    authCard.innerHTML = `
      <div class="auth-header">
        <img src="../LOGO.jpeg" alt="Teach Mental Logo" class="auth-logo-image">
        <h2>Ya tienes sesión iniciada</h2>
        <p class="auth-description">Bienvenido/a, ${user.fullName || user.email}</p>
      </div>
      <div style="text-align: center; padding: 2rem;">
        <div class="user-avatar" style="width: 80px; height: 80px; margin: 0 auto 1rem; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; display: flex; align-items: center; justify-content: center; border-radius: 50%; font-size: 2rem; font-weight: bold;">
          ${(user.fullName || user.email).charAt(0).toUpperCase()}
        </div>
        <p style="color: #10b981; font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">✓ Sesión activa</p>
        <p style="color: #6b7280; margin-bottom: 2rem;">Redirigiendo al dashboard...</p>
        <div class="loading-spinner" style="margin: 0 auto; width: 40px; height: 40px; border: 4px solid #e5e7eb; border-top-color: #10b981; border-radius: 50%; animation: spin 1s linear infinite;"></div>
      </div>
    `;
  }
  
  // Update header to show logged in state
  updateHeaderForLoggedInUser(user);
}

function updateHeaderForLoggedInUser(user) {
  const headerActions = document.querySelector('.header-actions');
  if (headerActions && user) {
    const userName = user.fullName || user.email.split('@')[0];
    const initial = userName.charAt(0).toUpperCase();
    
    headerActions.innerHTML = `
      <div class="user-menu-container" style="display: flex; align-items: center; gap: 1rem;">
        <span style="color: #374151; font-size: 0.875rem;">Hola, <strong>${userName}</strong></span>
        <a href="dashboard.html" class="btn btn-primary" style="display: flex; align-items: center; gap: 0.5rem;">
          <div style="width: 24px; height: 24px; background: white; color: #10b981; display: flex; align-items: center; justify-content: center; border-radius: 50%; font-weight: bold; font-size: 0.75rem;">
            ${initial}
          </div>
          <span>Mi Dashboard</span>
        </a>
      </div>
    `;
  }
}

function showGeneralError(message) {
  const errorDiv = document.getElementById('generalError');
  const errorText = document.getElementById('generalErrorText');
  if (errorDiv && errorText) {
    errorText.textContent = message;
    errorDiv.style.display = 'flex';
  }
}

function hideGeneralError() {
  const errorDiv = document.getElementById('generalError');
  if (errorDiv) {
    errorDiv.style.display = 'none';
  }
}

function showSuccess(message) {
  const successDiv = document.getElementById('successMessage');
  const successText = document.getElementById('successMessageText');
  if (successDiv && successText) {
    successText.textContent = message;
    successDiv.style.display = 'flex';
  }
}

function hideSuccess() {
  const successDiv = document.getElementById('successMessage');
  if (successDiv) {
    successDiv.style.display = 'none';
  }
}

// ========== Page Detection ==========
function getCurrentPage() {
  const path = window.location.pathname;
  if (path.includes('login.html')) return 'login';
  if (path.includes('register.html')) return 'register';
  if (path.includes('dashboard.html')) return 'dashboard';
  return 'other';
}

// ========== Login Page ==========
function initLoginPage() {
  const loginForm = document.getElementById('loginForm');
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');
  const forgotPassword = document.getElementById('forgotPassword');
  const emailInput = document.getElementById('email');
  const loginBtn = document.getElementById('loginBtn');

  // Check if already logged in
  const currentUser = getCurrentUser();
  if (currentUser) {
    console.log('User already logged in:', currentUser);
    showAlreadyLoggedInMessage(currentUser);
    // Redirect after showing message
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2000);
    return;
  }

  // Toggle password visibility
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      this.classList.toggle('active');
    });
  }

  // Forgot password
  if (forgotPassword) {
    forgotPassword.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Funcionalidad de recuperación de contraseña en desarrollo.\n\nPor ahora, puedes usar las credenciales de demo:\nEmail: demo@teachmental.com\nContraseña: demo123');
    });
  }

  // Email validation on blur
  if (emailInput) {
    emailInput.addEventListener('blur', function() {
      const email = this.value.trim();
      if (email && !validateEmail(email)) {
        showError('emailError', 'Por favor ingresa un correo electrónico válido');
        this.classList.add('error');
      } else {
        clearError('emailError');
        this.classList.remove('error');
        if (email) this.classList.add('success');
      }
    });

    emailInput.addEventListener('input', function() {
      clearError('emailError');
      this.classList.remove('error');
    });
  }

  // Password validation
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      clearError('passwordError');
      this.classList.remove('error');
    });
  }

  // Form submission
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      hideGeneralError();
      hideSuccess();

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const rememberMe = document.getElementById('rememberMe').checked;

      // Validation
      let isValid = true;

      if (!email) {
        showError('emailError', 'El correo electrónico es requerido');
        isValid = false;
      } else if (!validateEmail(email)) {
        showError('emailError', 'Por favor ingresa un correo electrónico válido');
        isValid = false;
      }

      if (!password) {
        showError('passwordError', 'La contraseña es requerida');
        isValid = false;
      } else if (password.length < 6) {
        showError('passwordError', 'La contraseña debe tener al menos 6 caracteres');
        isValid = false;
      }

      if (!isValid) return;

      // Disable button
      loginBtn.disabled = true;
      loginBtn.textContent = 'Iniciando sesión...';

      // Simulate authentication delay
      setTimeout(() => {
        // Check demo user
        if (email === DEMO_USER.email && password === DEMO_USER.password) {
          const user = {
            email: DEMO_USER.email,
            fullName: DEMO_USER.fullName,
            loginTime: new Date().toISOString()
          };
          setCurrentUser(user);
          if (rememberMe) {
            localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, 'true');
          }
          showSuccess('¡Inicio de sesión exitoso! Redirigiendo...');
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1000);
          return;
        }

        // Check registered users
        const users = getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          const currentUser = {
            email: user.email,
            fullName: user.fullName,
            loginTime: new Date().toISOString()
          };
          setCurrentUser(currentUser);
          if (rememberMe) {
            localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, 'true');
          }
          showSuccess('¡Inicio de sesión exitoso! Redirigiendo...');
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 1000);
        } else {
          showGeneralError('Correo electrónico o contraseña incorrectos');
          loginBtn.disabled = false;
          loginBtn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
              <polyline points="10 17 15 12 10 7"></polyline>
              <line x1="15" y1="12" x2="3" y2="12"></line>
            </svg>
            Iniciar sesión
          `;
        }
      }, 800);
    });
  }
}

// ========== Register Page ==========
function initRegisterPage() {
  const registerForm = document.getElementById('registerForm');
  const togglePassword = document.getElementById('togglePassword');
  const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const registerBtn = document.getElementById('registerBtn');

  // Check if already logged in
  const currentUser = getCurrentUser();
  if (currentUser) {
    console.log('User already logged in:', currentUser);
    showAlreadyLoggedInMessage(currentUser);
    // Redirect after showing message
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2000);
    return;
  }

  // Toggle password visibility
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
      const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      passwordInput.setAttribute('type', type);
      this.classList.toggle('active');
    });
  }

  if (toggleConfirmPassword && confirmPasswordInput) {
    toggleConfirmPassword.addEventListener('click', function() {
      const type = confirmPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
      confirmPasswordInput.setAttribute('type', type);
      this.classList.toggle('active');
    });
  }

  // Password strength indicator
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      const password = this.value;
      const lengthRequirement = document.getElementById('req-length');

      if (lengthRequirement) {
        if (password.length >= 6) {
          lengthRequirement.classList.add('valid');
        } else {
          lengthRequirement.classList.remove('valid');
        }
      }

      clearError('passwordError');
      this.classList.remove('error');
    });
  }

  // Confirm password validation
  if (confirmPasswordInput && passwordInput) {
    confirmPasswordInput.addEventListener('input', function() {
      clearError('confirmPasswordError');
      this.classList.remove('error');
      
      if (this.value && this.value !== passwordInput.value) {
        showError('confirmPasswordError', 'Las contraseñas no coinciden');
        this.classList.add('error');
      } else if (this.value === passwordInput.value) {
        this.classList.add('success');
      }
    });
  }

  // Email validation
  const emailInput = document.getElementById('email');
  if (emailInput) {
    emailInput.addEventListener('blur', function() {
      const email = this.value.trim();
      if (email && !validateEmail(email)) {
        showError('emailError', 'Por favor ingresa un correo electrónico válido');
        this.classList.add('error');
      } else {
        clearError('emailError');
        this.classList.remove('error');
        if (email) this.classList.add('success');
      }
    });

    emailInput.addEventListener('input', function() {
      clearError('emailError');
      this.classList.remove('error');
    });
  }

  // Full name validation
  const fullNameInput = document.getElementById('fullName');
  if (fullNameInput) {
    fullNameInput.addEventListener('input', function() {
      clearError('fullNameError');
      this.classList.remove('error');
    });
  }

  // Form submission
  if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      hideGeneralError();
      hideSuccess();

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirmPassword').value;
      const acceptTerms = document.getElementById('acceptTerms').checked;

      // Validation
      let isValid = true;

      if (!fullName || fullName.length < 3) {
        showError('fullNameError', 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
      }

      if (!email) {
        showError('emailError', 'El correo electrónico es requerido');
        isValid = false;
      } else if (!validateEmail(email)) {
        showError('emailError', 'Por favor ingresa un correo electrónico válido');
        isValid = false;
      }

      if (!password) {
        showError('passwordError', 'La contraseña es requerida');
        isValid = false;
      } else if (password.length < 6) {
        showError('passwordError', 'La contraseña debe tener al menos 6 caracteres');
        isValid = false;
      }

      if (!confirmPassword) {
        showError('confirmPasswordError', 'Debes confirmar tu contraseña');
        isValid = false;
      } else if (password !== confirmPassword) {
        showError('confirmPasswordError', 'Las contraseñas no coinciden');
        isValid = false;
      }

      if (!acceptTerms) {
        showError('termsError', 'Debes aceptar los términos y condiciones');
        isValid = false;
      }

      if (!isValid) return;

      // Check if email already exists
      const users = getUsers();
      const emailExists = users.some(u => u.email === email) || email === DEMO_USER.email;

      if (emailExists) {
        showGeneralError('Este correo electrónico ya está registrado');
        return;
      }

      // Disable button
      registerBtn.disabled = true;
      registerBtn.textContent = 'Creando cuenta...';

      // Simulate registration delay
      setTimeout(() => {
        // Create new user
        const newUser = {
          fullName,
          email,
          password,
          registeredAt: new Date().toISOString()
        };

        users.push(newUser);
        saveUsers(users);

        // Auto login
        const currentUser = {
          email: newUser.email,
          fullName: newUser.fullName,
          loginTime: new Date().toISOString()
        };
        setCurrentUser(currentUser);

        showSuccess('¡Cuenta creada exitosamente! Redirigiendo...');
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 1500);
      }, 800);
    });
  }
}

// ========== Dashboard Page ==========
function initDashboardPage() {
  const currentUser = getCurrentUser();

  // Redirect if not logged in
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  console.log('Dashboard: Current user:', currentUser);

  // Update user name in UI - multiple possible elements
  const userNameElements = document.querySelectorAll('#userName, #dashboardUserName, .user-name');
  userNameElements.forEach(el => {
    if (el) {
      el.textContent = currentUser.fullName || 'Usuario';
      console.log('Updated element:', el.id || el.className, 'with name:', currentUser.fullName);
    }
  });

  // Update avatar if exists
  const avatarElements = document.querySelectorAll('.user-avatar, .profile-avatar');
  avatarElements.forEach(avatar => {
    if (avatar && currentUser.fullName) {
      const initials = currentUser.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      avatar.innerHTML = `<span class="avatar-initials">${initials}</span>`;
    }
  });

  // User menu dropdown
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const isVisible = userDropdown.style.display === 'block';
      userDropdown.style.display = isVisible ? 'none' : 'block';
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
      if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
        userDropdown.style.display = 'none';
      }
    });
  }

  // Mobile menu toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
      if (navMenu.classList.contains('active') &&
          !navMenu.contains(e.target) && 
          !mobileMenuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }

  // Logout functionality
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        clearCurrentUser();
        window.location.href = 'login.html';
      }
    });
  }

  // Profile link
  const profileLink = document.getElementById('profileLink');
  if (profileLink) {
    profileLink.addEventListener('click', function(e) {
      if (this.getAttribute('href') === '#') {
        e.preventDefault();
        window.location.href = 'profile.html';
      }
    });
  }

  // Settings (placeholder)
  const settingsLink = document.getElementById('settingsLink');
  if (settingsLink) {
    settingsLink.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Funcionalidad de configuración en desarrollo');
    });
  }
  
  console.log('Dashboard initialized successfully');
}

// ========== Initialize ==========
function init() {
  // Set current year in footer
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // Initialize based on current page
  const currentPage = getCurrentPage();

  switch (currentPage) {
    case 'login':
      initLoginPage();
      break;
    case 'register':
      initRegisterPage();
      break;
    case 'dashboard':
      initDashboardPage();
      break;
  }

  console.log('Teach Mental Auth System initialized');
}

// ========== Start App ==========
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
