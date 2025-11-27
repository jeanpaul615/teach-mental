// ========== Import AI Assistant ==========
// AI Assistant will be loaded via script tag

// ========== State Management ==========
let state = {
  loggedIn: false,
  chatOpen: false,
  currentUser: null
};

// Storage keys
const STORAGE_KEYS = {
  USERS: 'teachmental_users',
  CURRENT_USER: 'teachmental_current_user',
  REMEMBER_ME: 'teachmental_remember_me'
};

// ========== Utility Functions ==========
function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

// ========== DOM Elements ==========
const chatFab = document.getElementById('chatFab');
const chatWindow = document.getElementById('chatWindow');
const btnRegistro = document.getElementById('btnRegistro');
const btnLogin = document.getElementById('btnLogin');
const currentYearSpan = document.getElementById('currentYear');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

// ========== Initialize App ==========
function init() {
  // Check if user is logged in
  checkUserSession();
  
  // Set current year in footer
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
  
  // Add event listeners
  setupEventListeners();
  
  // Add smooth scroll behavior for navigation links
  setupSmoothScroll();
  
  console.log('Teach Mental app initialized');
}

// ========== Check User Session ==========
function checkUserSession() {
  const currentUser = getCurrentUser();
  
  if (currentUser) {
    state.loggedIn = true;
    state.currentUser = currentUser;
    updateHeaderForLoggedInUser(currentUser);
    console.log('User logged in:', currentUser.fullName);
  } else {
    state.loggedIn = false;
    state.currentUser = null;
    console.log('No user logged in');
  }
}

// ========== Update Header for Logged In User ==========
function updateHeaderForLoggedInUser(user) {
  const headerActions = document.querySelector('.header-actions');
  
  if (headerActions) {
    // Replace auth buttons with user menu
    headerActions.innerHTML = `
      <div class="user-menu-container">
        <button class="user-menu-btn" id="userMenuBtn">
          <div class="user-avatar-small">
            <span class="avatar-initials">${getInitials(user.fullName)}</span>
          </div>
          <span class="user-name" id="userName">${user.fullName}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div class="user-dropdown" id="userDropdown" style="display: none;">
          <a href="pages/dashboard.html" class="dropdown-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            Dashboard
          </a>
          <a href="pages/profile.html" class="dropdown-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            Mi Perfil
          </a>
          <div class="dropdown-divider"></div>
          <a href="#" class="dropdown-item" id="logoutBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Cerrar sesión
          </a>
        </div>
      </div>
    `;
    
    // Setup user menu
    setupUserMenu();
  }
}

// ========== Get Initials ==========
function getInitials(fullName) {
  if (!fullName) return 'U';
  return fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

// ========== Setup User Menu ==========
function setupUserMenu() {
  const userMenuBtn = document.getElementById('userMenuBtn');
  const userDropdown = document.getElementById('userDropdown');
  const logoutBtn = document.getElementById('logoutBtn');
  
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
  
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
        window.location.reload();
      }
    });
  }
}

// ========== Event Listeners ==========
function setupEventListeners() {
  // Chat button
  if (chatFab) {
    chatFab.addEventListener('click', toggleChat);
  }
  
  // Login/Register buttons
  if (btnRegistro) {
    btnRegistro.addEventListener('click', handleRegister);
  }
  
  if (btnLogin) {
    btnLogin.addEventListener('click', handleLogin);
  }
  
  // Mobile menu toggle
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    
    // Close menu when clicking a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
  
  // Close chat when clicking outside
  document.addEventListener('click', (e) => {
    if (chatWindow && state.chatOpen && 
        !chatWindow.contains(e.target) && 
        chatFab && !chatFab.contains(e.target)) {
      closeChat();
    }
    
    // Close mobile menu when clicking outside
    if (navMenu && navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) && 
        mobileMenuToggle && !mobileMenuToggle.contains(e.target)) {
      navMenu.classList.remove('active');
    }
  });
  
  // Add hover effects to cards
  addCardHoverEffects();
  
  // Add click handlers to all buttons
  addButtonClickHandlers();
}

// ========== Chat Functions ==========
function toggleChat() {
  if (state.chatOpen) {
    closeChat();
  } else {
    openChat();
  }
}

function openChat() {
  state.chatOpen = true;
  chatWindow.style.display = 'block';
  chatWindow.style.animation = 'slideInUp 0.3s ease-out';
  
  // Initialize chat if first time
  if (!chatWindow.dataset.initialized) {
    initializeChat();
    chatWindow.dataset.initialized = 'true';
  }
  
  console.log('Chat opened');
}

function closeChat() {
  state.chatOpen = false;
  chatWindow.style.animation = 'fadeOut 0.2s ease-out';
  setTimeout(() => {
    chatWindow.style.display = 'none';
  }, 200);
  console.log('Chat closed');
}

// ========== AI Chat Integration ==========
function initializeChat() {
  if (!window.aiAssistant) {
    console.error('AI Assistant not loaded');
    return;
  }
  
  // Clear default content and rebuild chat interface
  const chatContent = chatWindow.querySelector('.chat-messages') || createChatInterface();
  
  // Load chat history
  loadChatHistory();
  
  // Show welcome message if no history
  if (window.aiAssistant.getHistory().length === 0) {
    addMessageToChat('assistant', '¡Hola! 👋 Soy tu asistente de bienestar emocional de Teach Mental. Estoy aquí para escucharte, apoyarte y ayudarte a encontrar los recursos que necesitas. ¿Cómo te sientes hoy?');
  }
  
  console.log('Chat initialized with AI Assistant');
}

function createChatInterface() {
  // Find or create messages container
  let messagesContainer = chatWindow.querySelector('.chat-messages');
  
  if (!messagesContainer) {
    // Restructure chat window
    const header = chatWindow.querySelector('.chat-header');
    const input = chatWindow.querySelector('.chat-input');
    const button = chatWindow.querySelector('.btn');
    
    // Create messages container
    messagesContainer = document.createElement('div');
    messagesContainer.className = 'chat-messages';
    
    // Create input container
    const inputContainer = document.createElement('div');
    inputContainer.className = 'chat-input-container';
    
    // Rebuild structure
    chatWindow.innerHTML = '';
    chatWindow.appendChild(header);
    chatWindow.appendChild(messagesContainer);
    chatWindow.appendChild(inputContainer);
    
    if (input) {
      inputContainer.appendChild(input);
    }
    if (button) {
      button.textContent = 'Enviar';
      button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg> Enviar';
      inputContainer.appendChild(button);
    }
  }
  
  return messagesContainer;
}

function loadChatHistory() {
  if (!window.aiAssistant) {
    console.warn('AI Assistant not ready yet');
    return;
  }
  
  const history = window.aiAssistant.getHistory();
  const messagesContainer = chatWindow.querySelector('.chat-messages');
  
  if (!messagesContainer) return;
  
  if (history.length > 0) {
    // Clear existing messages
    messagesContainer.innerHTML = '';
    
    // Add last 10 messages from history
    const recentHistory = history.slice(-10);
    recentHistory.forEach(msg => {
      addMessageToChat(msg.role, msg.content, false);
    });
    
    scrollChatToBottom();
  } else {
    // Show welcome message on first open
    setTimeout(() => {
      const welcomeMessage = '¡Hola! 👋 Soy MentalBot, tu asistente de bienestar emocional. Estoy aquí para escucharte y apoyarte. ¿Cómo te sientes hoy?';
      addMessageToChat('assistant', welcomeMessage);
    }, 500);
  }
}

function addMessageToChat(role, content, animate = true) {
  const messagesContainer = chatWindow.querySelector('.chat-messages');
  if (!messagesContainer) return;
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${role === 'user' ? 'user-message' : 'assistant-message'}`;
  
  if (animate) {
    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(10px)';
  }
  
  // Add avatar for assistant
  if (role === 'assistant') {
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
    messageDiv.appendChild(avatar);
  }
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.innerHTML = formatMessage(content);
  messageDiv.appendChild(contentDiv);
  
  const timeDiv = document.createElement('div');
  timeDiv.className = 'message-time';
  timeDiv.textContent = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  messageDiv.appendChild(timeDiv);
  
  messagesContainer.appendChild(messageDiv);
  
  if (animate) {
    setTimeout(() => {
      messageDiv.style.transition = 'all 0.3s ease-out';
      messageDiv.style.opacity = '1';
      messageDiv.style.transform = 'translateY(0)';
    }, 10);
  }
  
  scrollChatToBottom();
}

function formatMessage(text) {
  // Convert line breaks to <br>
  text = text.replace(/\n/g, '<br>');
  
  // Make links clickable
  text = text.replace(/#(\w+)/g, '<a href="#$1" onclick="closeChat(); return true;">ir a $1</a>');
  
  // Bold text between **
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  
  // Emoji support
  return text;
}

function scrollChatToBottom() {
  const messagesContainer = chatWindow.querySelector('.chat-messages');
  if (messagesContainer) {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

function showTypingIndicator() {
  const messagesContainer = chatWindow.querySelector('.chat-messages');
  if (!messagesContainer) return;
  
  const typingDiv = document.createElement('div');
  typingDiv.className = 'chat-message assistant-message typing-indicator';
  typingDiv.id = 'typingIndicator';
  typingDiv.innerHTML = `
    <div class="message-avatar">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
      </svg>
    </div>
    <div class="message-content">
      <div class="typing-dots">
        <span></span><span></span><span></span>
      </div>
    </div>
  `;
  
  messagesContainer.appendChild(typingDiv);
  scrollChatToBottom();
}

function removeTypingIndicator() {
  const typingIndicator = document.getElementById('typingIndicator');
  if (typingIndicator) {
    typingIndicator.remove();
  }
}

async function sendMessage() {
  const input = chatWindow.querySelector('.chat-input');
  if (!input) return;
  
  const message = input.value.trim();
  if (!message) {
    return;
  }
  
  // Add user message to chat
  addMessageToChat('user', message);
  
  // Clear input
  input.value = '';
  input.style.height = 'auto';
  
  // Show typing indicator
  showTypingIndicator();
  
  try {
    // Check if AI Assistant is loaded
    if (!window.aiAssistant) {
      console.error('AI Assistant not loaded! Check if ai-assistant.js is included before app.js');
      throw new Error('AI Assistant not available');
    }
    
    console.log('Processing message:', message);
    
    // Get AI response
    const response = await window.aiAssistant.processMessage(message);
    
    console.log('AI Response received:', response);
    
    if (!response || !response.text) {
      throw new Error('Invalid response from AI');
    }
    
    // Simulate typing delay for more natural feel
    const typingDelay = Math.min(response.text.length * 20, 2000);
    await new Promise(resolve => setTimeout(resolve, typingDelay));
    
    // Remove typing indicator
    removeTypingIndicator();
    
    // Add assistant response
    addMessageToChat('assistant', response.text);
    
    // Handle urgent messages
    if (response.urgent || response.critical) {
      playUrgentNotification();
    }
    
  } catch (error) {
    console.error('Error processing message:', error);
    console.error('Error stack:', error.stack);
    removeTypingIndicator();
    addMessageToChat('assistant', 'Disculpa, tuve un problema procesando tu mensaje. ¿Podrías intentar de nuevo?');
  }
}

function playUrgentNotification() {
  // Visual notification for urgent messages
  const chatHeader = chatWindow.querySelector('.chat-header');
  if (chatHeader) {
    chatHeader.style.backgroundColor = '#ef4444';
    setTimeout(() => {
      chatHeader.style.backgroundColor = '';
    }, 3000);
  }
}

// ========== Auth Functions ==========
function handleRegister() {
  console.log('Register clicked');
  window.location.href = 'pages/register.html';
}

function handleLogin() {
  console.log('Login clicked');
  window.location.href = 'pages/login.html';
}

// ========== Mobile Menu ==========
function toggleMobileMenu() {
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}

// ========== Smooth Scroll ==========
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ========== Card Effects ==========
function addCardHoverEffects() {
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
}

// ========== Button Handlers ==========
function addButtonClickHandlers() {
  // Agendar cita buttons
  document.querySelectorAll('.card-consult .btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.card-consult');
      const nameElement = card.querySelector('h4');
      const name = nameElement ? nameElement.textContent : 'el profesional';
      console.log(`Agendar cita con: ${name}`);
      alert(`Solicitud de cita con ${name} registrada. Te contactaremos pronto.`);
    });
  });
  
  // Leer guías buttons
  document.querySelectorAll('.card-resource .btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.card-resource');
      const titleElement = card.querySelector('h4');
      const title = titleElement ? titleElement.textContent : 'el recurso';
      console.log(`Leer recurso: ${title}`);
      alert(`Abriendo: ${title}\n\nEste recurso estará disponible próximamente.`);
    });
  });
  
  // Contactar help buttons
  document.querySelectorAll('.card-help .btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const card = this.closest('.card-help');
      const titleElement = card.querySelector('h4');
      const contactElement = card.querySelector('.help-contact');
      const title = titleElement ? titleElement.textContent : 'Ayuda';
      const contact = contactElement ? contactElement.textContent : '';
      console.log(`Contactar: ${title} - ${contact}`);
      alert(`${title}\n${contact}\n\nTe redirigiremos al canal de contacto.`);
    });
  });
  
  // Chat send button
  if (chatWindow) {
    const chatSendBtn = chatWindow.querySelector('.btn-primary');
    const chatInput = chatWindow.querySelector('.chat-input');
    
    if (chatSendBtn && chatInput) {
      chatSendBtn.addEventListener('click', sendMessage);
      
      // Allow Enter key in chat (Shift+Enter for new line)
      chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMessage();
        }
      });
      
      // Auto-resize textarea
      chatInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
      });
    }
  }
}

// ========== Scroll Animations ==========
function handleScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe sections
  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
  });
}

// ========== Start App ==========
// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Add scroll animations after a short delay
setTimeout(handleScrollAnimations, 100);

// ========== Utility Functions ==========
// Log state changes for debugging
window.addEventListener('statechange', () => {
  console.log('State updated:', state);
});

// Add CSS animation for fadeOut
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(10px);
    }
  }
`;
document.head.appendChild(style);

console.log('Teach Mental - App JS loaded successfully');
