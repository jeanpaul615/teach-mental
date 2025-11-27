// ========== Profile Page JavaScript ==========

// Storage keys
const STORAGE_KEYS = {
  USERS: 'teachmental_users',
  CURRENT_USER: 'teachmental_current_user',
  PROFILE_DATA: 'teachmental_profile_data'
};

// ========== Utility Functions ==========
function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

function getProfileData() {
  const data = localStorage.getItem(STORAGE_KEYS.PROFILE_DATA);
  return data ? JSON.parse(data) : {};
}

function saveProfileData(data) {
  localStorage.setItem(STORAGE_KEYS.PROFILE_DATA, JSON.stringify(data));
}

function getUsers() {
  const users = localStorage.getItem(STORAGE_KEYS.USERS);
  return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function showSuccess(elementId, message) {
  const element = document.getElementById(elementId);
  if (element) {
    const textSpan = element.querySelector('span');
    if (textSpan) textSpan.textContent = message;
    element.style.display = 'flex';
    setTimeout(() => {
      element.style.display = 'none';
    }, 3000);
  }
}

function showError(elementId, message) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = message;
    element.style.display = 'flex';
  }
}

function clearError(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = '';
    element.style.display = 'none';
  }
}

// ========== Initialize Profile Page ==========
function initProfilePage() {
  const currentUser = getCurrentUser();
  
  // Redirect if not logged in
  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }

  console.log('Profile page: Current user:', currentUser);

  // Load profile data
  loadProfileData(currentUser);

  // Setup tabs
  setupTabs();

  // Setup forms
  setupProfileForm();
  setupSecurityForm();
  setupPreferencesForm();

  // Setup password toggles
  setupPasswordToggles();

  // Setup avatar change
  setupAvatarChange();
  
  // Setup navigation
  setupNavigation();
  
  console.log('Profile page initialized');
}

// ========== Setup Navigation ==========
function setupNavigation() {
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
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        localStorage.removeItem('teachmental_remember_me');
        window.location.href = 'login.html';
      }
    });
  }
}

// ========== Load Profile Data ==========
function loadProfileData(currentUser) {
  console.log('=== LOADING PROFILE DATA ===');
  console.log('Current user from localStorage:', currentUser);
  
  // Set header info
  const profileNameEl = document.getElementById('profileName');
  const profileEmailEl = document.getElementById('profileEmail');
  const userNameEl = document.getElementById('userName');
  
  if (profileNameEl) {
    profileNameEl.textContent = currentUser.fullName || 'Usuario';
    console.log('✓ Profile name set:', currentUser.fullName);
  }
  
  if (profileEmailEl) {
    profileEmailEl.textContent = currentUser.email || '';
    console.log('✓ Profile email set:', currentUser.email);
  }
  
  if (userNameEl) {
    userNameEl.textContent = currentUser.fullName || 'Usuario';
    console.log('✓ Header user name set:', currentUser.fullName);
  }
  
  // Set join date
  const joinDate = currentUser.registeredAt || currentUser.loginTime;
  const profileJoinDateEl = document.getElementById('profileJoinDate');
  if (profileJoinDateEl && joinDate) {
    const date = new Date(joinDate);
    const formattedDate = date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long'
    });
    profileJoinDateEl.textContent = formattedDate;
    console.log('✓ Join date set:', formattedDate);
  }

  // Get profile data from localStorage
  const profileData = getProfileData();
  console.log('All profile data from localStorage:', profileData);
  
  const userProfile = profileData[currentUser.email] || {};
  console.log('User specific profile data:', userProfile);

  // Fill form fields - Personal Info Tab
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const institutionInput = document.getElementById('institution');
  const bioInput = document.getElementById('bio');
  
  if (fullNameInput) {
    fullNameInput.value = currentUser.fullName || '';
    console.log('✓ Full name input:', fullNameInput.value);
  }
  
  if (emailInput) {
    emailInput.value = currentUser.email || '';
    emailInput.disabled = true; // Email shouldn't be editable
    console.log('✓ Email input:', emailInput.value);
  }
  
  if (phoneInput) {
    phoneInput.value = userProfile.phone || '';
    console.log('✓ Phone input:', phoneInput.value);
  }
  
  if (institutionInput) {
    institutionInput.value = userProfile.institution || '';
    console.log('✓ Institution input:', institutionInput.value);
  }
  
  if (bioInput) {
    bioInput.value = userProfile.bio || '';
    console.log('✓ Bio input:', bioInput.value);
  }

  // Load preferences
  const emailNotifications = document.getElementById('emailNotifications');
  const appointmentReminders = document.getElementById('appointmentReminders');
  const newsletterSubscription = document.getElementById('newsletterSubscription');
  const profileVisibility = document.getElementById('profileVisibility');
  const activityTracking = document.getElementById('activityTracking');
  
  if (emailNotifications) {
    emailNotifications.checked = userProfile.emailNotifications !== false;
    console.log('✓ Email notifications:', emailNotifications.checked);
  }
  
  if (appointmentReminders) {
    appointmentReminders.checked = userProfile.appointmentReminders !== false;
    console.log('✓ Appointment reminders:', appointmentReminders.checked);
  }
  
  if (newsletterSubscription) {
    newsletterSubscription.checked = userProfile.newsletterSubscription !== false;
    console.log('✓ Newsletter subscription:', newsletterSubscription.checked);
  }
  
  if (profileVisibility) {
    profileVisibility.checked = userProfile.profileVisibility || false;
    console.log('✓ Profile visibility:', profileVisibility.checked);
  }
  
  if (activityTracking) {
    activityTracking.checked = userProfile.activityTracking !== false;
    console.log('✓ Activity tracking:', activityTracking.checked);
  }

  // Set avatar initials
  const avatar = document.getElementById('profileAvatar');
  if (avatar && currentUser.fullName) {
    const names = currentUser.fullName.trim().split(' ');
    const initials = names.length >= 2 
      ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
      : names[0].substring(0, 2).toUpperCase();
    avatar.innerHTML = `<span class="avatar-initials">${initials}</span>`;
    console.log('✓ Avatar initials set:', initials);
  }
  
  console.log('=== PROFILE DATA LOADED SUCCESSFULLY ===');
}

// ========== Setup Tabs ==========
function setupTabs() {
  const tabs = document.querySelectorAll('.profile-tab');
  const tabContents = document.querySelectorAll('.profile-tab-content');

  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const tabName = this.getAttribute('data-tab');

      // Remove active class from all tabs and contents
      tabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active class to clicked tab and corresponding content
      this.classList.add('active');
      document.getElementById(`tab-${tabName}`).classList.add('active');
    });
  });
}

// ========== Profile Form ==========
function setupProfileForm() {
  const form = document.getElementById('profileForm');
  const cancelBtn = document.getElementById('cancelBtn');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const currentUser = getCurrentUser();
      const fullName = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const institution = document.getElementById('institution').value.trim();
      const bio = document.getElementById('bio').value.trim();

      console.log('=== SAVING PROFILE ===');
      console.log('Full name:', fullName);
      console.log('Phone:', phone);
      console.log('Institution:', institution);
      console.log('Bio:', bio);

      // Validation
      if (!fullName || fullName.length < 3) {
        showError('fullNameError', 'El nombre debe tener al menos 3 caracteres');
        return;
      }

      clearError('fullNameError');

      // Save to profile data
      const profileData = getProfileData();
      profileData[currentUser.email] = {
        ...profileData[currentUser.email],
        phone,
        institution,
        bio,
        lastUpdated: new Date().toISOString()
      };
      saveProfileData(profileData);
      console.log('✓ Profile data saved to localStorage:', profileData[currentUser.email]);

      // Update current user
      currentUser.fullName = fullName;
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
      console.log('✓ Current user updated in localStorage');

      // Update users list
      const users = getUsers();
      const userIndex = users.findIndex(u => u.email === currentUser.email);
      if (userIndex !== -1) {
        users[userIndex].fullName = fullName;
        saveUsers(users);
        console.log('✓ User list updated');
      }

      // Update UI elements
      const profileNameEl = document.getElementById('profileName');
      if (profileNameEl) {
        profileNameEl.textContent = fullName;
      }
      
      const userNameElements = document.querySelectorAll('#userName, .user-name');
      userNameElements.forEach(el => {
        el.textContent = fullName;
      });
      console.log('✓ UI elements updated');

      // Update avatar
      const avatar = document.getElementById('profileAvatar');
      if (avatar && fullName) {
        const names = fullName.trim().split(' ');
        const initials = names.length >= 2 
          ? (names[0][0] + names[names.length - 1][0]).toUpperCase()
          : names[0].substring(0, 2).toUpperCase();
        avatar.innerHTML = `<span class="avatar-initials">${initials}</span>`;
        console.log('✓ Avatar updated with initials:', initials);
      }

      console.log('=== PROFILE SAVED SUCCESSFULLY ===');
      showSuccess('profileSuccessMessage', '¡Perfil actualizado exitosamente!');
      
      // Scroll to success message
      setTimeout(() => {
        const successMsg = document.getElementById('profileSuccessMessage');
        if (successMsg) {
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener('click', function() {
      const currentUser = getCurrentUser();
      if (currentUser) {
        loadProfileData(currentUser);
        console.log('Profile form reset to original values');
      }
    });
  }
}

// ========== Security Form ==========
function setupSecurityForm() {
  const form = document.getElementById('securityForm');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const currentUser = getCurrentUser();
      const currentPassword = document.getElementById('currentPassword').value;
      const newPassword = document.getElementById('newPassword').value;
      const confirmNewPassword = document.getElementById('confirmNewPassword').value;

      console.log('=== CHANGING PASSWORD ===');

      // Clear errors
      clearError('currentPasswordError');
      clearError('newPasswordError');
      clearError('confirmNewPasswordError');

      // Validation
      let isValid = true;

      if (!currentPassword) {
        showError('currentPasswordError', 'Ingresa tu contraseña actual');
        isValid = false;
      }

      if (!newPassword) {
        showError('newPasswordError', 'Ingresa una nueva contraseña');
        isValid = false;
      } else if (newPassword.length < 6) {
        showError('newPasswordError', 'La contraseña debe tener al menos 6 caracteres');
        isValid = false;
      }

      if (!confirmNewPassword) {
        showError('confirmNewPasswordError', 'Confirma tu nueva contraseña');
        isValid = false;
      } else if (newPassword !== confirmNewPassword) {
        showError('confirmNewPasswordError', 'Las contraseñas no coinciden');
        isValid = false;
      }

      if (!isValid) {
        console.log('✗ Validation failed');
        return;
      }

      // Verify current password
      const users = getUsers();
      const userIndex = users.findIndex(u => u.email === currentUser.email);
      
      if (userIndex === -1) {
        console.log('✗ User not found in users list');
        showError('currentPasswordError', 'Error al verificar usuario');
        return;
      }
      
      const user = users[userIndex];

      if (user.password !== currentPassword) {
        console.log('✗ Current password is incorrect');
        showError('currentPasswordError', 'La contraseña actual es incorrecta');
        return;
      }

      // Update password
      users[userIndex].password = newPassword;
      saveUsers(users);
      console.log('✓ Password updated successfully');

      // Clear form
      document.getElementById('currentPassword').value = '';
      document.getElementById('newPassword').value = '';
      document.getElementById('confirmNewPassword').value = '';

      console.log('=== PASSWORD CHANGED SUCCESSFULLY ===');
      showSuccess('securitySuccessMessage', '¡Contraseña actualizada exitosamente!');
      
      // Scroll to success message
      setTimeout(() => {
        const successMsg = document.getElementById('securitySuccessMessage');
        if (successMsg) {
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    });
  }
}

// ========== Preferences Form ==========
function setupPreferencesForm() {
  const form = document.getElementById('preferencesForm');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const currentUser = getCurrentUser();
      const profileData = getProfileData();

      const preferences = {
        emailNotifications: document.getElementById('emailNotifications').checked,
        appointmentReminders: document.getElementById('appointmentReminders').checked,
        newsletterSubscription: document.getElementById('newsletterSubscription').checked,
        profileVisibility: document.getElementById('profileVisibility').checked,
        activityTracking: document.getElementById('activityTracking').checked,
        lastUpdated: new Date().toISOString()
      };

      console.log('=== SAVING PREFERENCES ===');
      console.log('Preferences:', preferences);

      profileData[currentUser.email] = {
        ...profileData[currentUser.email],
        ...preferences
      };

      saveProfileData(profileData);
      console.log('✓ Preferences saved to localStorage');
      console.log('=== PREFERENCES SAVED SUCCESSFULLY ===');
      
      showSuccess('preferencesSuccessMessage', '¡Preferencias actualizadas exitosamente!');
      
      // Scroll to success message
      setTimeout(() => {
        const successMsg = document.getElementById('preferencesSuccessMessage');
        if (successMsg) {
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 100);
    });
  }
}

// ========== Password Toggles ==========
function setupPasswordToggles() {
  const toggles = [
    { btn: 'toggleCurrentPassword', input: 'currentPassword' },
    { btn: 'toggleNewPassword', input: 'newPassword' },
    { btn: 'toggleConfirmNewPassword', input: 'confirmNewPassword' }
  ];

  toggles.forEach(({ btn, input }) => {
    const button = document.getElementById(btn);
    const inputField = document.getElementById(input);

    if (button && inputField) {
      button.addEventListener('click', function() {
        const type = inputField.getAttribute('type') === 'password' ? 'text' : 'password';
        inputField.setAttribute('type', type);
        this.classList.toggle('active');
      });
    }
  });
}

// ========== Avatar Change ==========
function setupAvatarChange() {
  const changeAvatarBtn = document.getElementById('changeAvatarBtn');

  if (changeAvatarBtn) {
    changeAvatarBtn.addEventListener('click', function() {
      alert('Funcionalidad de cambio de foto en desarrollo.\n\nPróximamente podrás subir tu propia imagen de perfil.');
    });
  }
}

// ========== Initialize ==========
function init() {
  // Set current year
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  initProfilePage();
  console.log('Profile page initialized');
}

// Start
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
