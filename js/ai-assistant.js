// ========== AI Assistant Module ==========
// Advanced AI chatbot for Teach Mental platform

// ========== Configuration ==========
const AI_CONFIG = {
  name: 'MentalBot',
  version: '2.0',
  maxHistory: 20,
  typingSpeed: 30, // ms per character
  sentimentAnalysis: true,
  contextAware: true
};

// Storage keys
const AI_STORAGE_KEYS = {
  CHAT_HISTORY: 'teachmental_chat_history',
  USER_PREFERENCES: 'teachmental_ai_preferences',
  CONVERSATION_ID: 'teachmental_conversation_id'
};

// ========== State Management ==========
let aiState = {
  isTyping: false,
  conversationId: null,
  messageCount: 0,
  currentEmotion: 'neutral',
  lastInteraction: null
};

// ========== Knowledge Base ==========
const KNOWLEDGE_BASE = {
  greetings: [
    '¡Hola! 👋 Soy tu asistente de bienestar emocional. ¿En qué puedo ayudarte hoy?',
    '¡Bienvenido/a! 🌟 Estoy aquí para apoyarte. ¿Qué te gustaría conversar?',
    'Hola, es un gusto saludarte 😊 ¿Cómo te sientes hoy?'
  ],
  
  mentalHealth: {
    stress: {
      keywords: ['estrés', 'estresado', 'estresada', 'agobiado', 'agobiada', 'presión', 'tensión'],
      responses: [
        'Entiendo que el estrés puede ser abrumador. Te recomiendo probar algunas técnicas de respiración profunda. ¿Te gustaría que te guíe en un ejercicio rápido?',
        'El estrés docente es muy común. ¿Has intentado establecer límites claros entre tu trabajo y tiempo personal? Puedo darte algunos consejos prácticos.',
        'Te escucho. El manejo del estrés es clave para tu bienestar. En nuestra sección de "Guías y materiales" encontrarás recursos específicos del Ministerio de Educación sobre este tema.'
      ],
      resources: ['#guias', 'recursos de mindfulness', 'técnicas de relajación']
    },
    
    anxiety: {
      keywords: ['ansiedad', 'ansioso', 'ansiosa', 'nervios', 'nervioso', 'nerviosa', 'preocupado', 'preocupada', 'miedo'],
      responses: [
        'La ansiedad es una respuesta natural, pero entiendo que puede ser difícil de manejar. ¿Has considerado hablar con un profesional? Tenemos psicólogos disponibles en nuestra sección de consultas.',
        'Respira hondo conmigo: inhala por 4 segundos, sostén 4 segundos, exhala por 4 segundos. La ansiedad puede manejarse con técnicas apropiadas.',
        'Tu bienestar es importante. ¿Te gustaría explorar nuestros recursos sobre manejo de ansiedad o agendar una consulta con uno de nuestros psicólogos?'
      ],
      resources: ['#consultas', 'ejercicios de respiración', 'grounding techniques']
    },
    
    burnout: {
      keywords: ['burnout', 'agotado', 'agotada', 'cansado', 'cansada', 'sin energía', 'desmotivado', 'desmotivada'],
      responses: [
        'El síndrome de burnout es muy real entre docentes. Reconocer que necesitas apoyo es un gran primer paso. ¿Has pensado en tomar un descanso o hablar con un terapeuta ocupacional?',
        'Entiendo ese agotamiento. Es importante que cuides de ti mismo/a. Te sugiero revisar nuestra sección de "Canales de ayuda" donde encontrarás apoyo especializado por facultad.',
        'El burnout requiere atención seria. Además de descanso, es importante hablar con alguien. ¿Te gustaría que te conecte con los recursos de apoyo de la UTP?'
      ],
      resources: ['#ayuda', 'PAI por facultad', 'terapia ocupacional']
    },
    
    depression: {
      keywords: ['depresión', 'deprimido', 'deprimida', 'triste', 'tristeza', 'soledad', 'vacío', 'sin esperanza'],
      responses: [
        'Lo que sientes es válido y mereces apoyo profesional. Te recomiendo contactar urgentemente con nuestros servicios de salud mental. ¿Quieres que te muestre los contactos directos?',
        'La depresión es una condición seria que requiere atención profesional. En la sección de "Canales de ayuda" encontrarás contacto directo con psicólogos clínicos. Por favor, no dudes en buscar ayuda.',
        'Gracias por compartir esto conmigo. Es muy importante que hables con un profesional de la salud mental. Puedo ayudarte a encontrar los recursos adecuados aquí en la plataforma.'
      ],
      resources: ['#consultas', '#ayuda', 'línea de emergencia 7411'],
      urgent: true
    },
    
    crisis: {
      keywords: ['suicidio', 'morir', 'acabar', 'terminar todo', 'no puedo más', 'quiero desaparecer'],
      responses: [
        '🚨 EMERGENCIA: Lo que sientes es muy importante. Por favor, contacta INMEDIATAMENTE la línea de emergencia UTP: 7411 o el Área de Salud Integral. También puedes llamar a la Línea Nacional de Prevención del Suicidio: 106. No estás solo/a.',
        '🚨 Tu vida es valiosa. NECESITAS ayuda profesional urgente. Por favor llama YA a: \n- Emergencia UTP: 7411\n- Línea Nacional: 106\n- WhatsApp Salud Mental: 3007548933',
        '🚨 ATENCIÓN URGENTE NECESARIA. Por favor, contacta estos recursos de emergencia inmediatamente:\n- Línea 106 (24/7)\n- Emergencia UTP: 7411\n- elizabeth.fernandez@utp.edu.co\nNo enfrentes esto solo/a.'
      ],
      resources: ['línea 106', 'emergencia 7411'],
      urgent: true,
      critical: true
    }
  },
  
  resources: {
    podcasts: {
      keywords: ['podcast', 'escuchar', 'audio', 'marian rojas', 'entiende tu mente'],
      response: 'Tenemos excelentes podcasts sobre salud mental. Te recomiendo especialmente "El podcast de Marian Rojas Estapé" para gestión emocional, y "Entiende tu mente" para psicología práctica. ¿Te gustaría explorar nuestra sección de podcasts?',
      link: '#podcast'
    },
    
    guides: {
      keywords: ['guía', 'material', 'recurso', 'documento', 'leer', 'información'],
      response: 'Contamos con recursos oficiales del Ministerio de Educación Nacional y universidades colombianas. Incluyen lineamientos de bienestar, herramientas para educación superior y buenas prácticas. ¿Te interesa algún tema específico?',
      link: '#guias'
    },
    
    consultation: {
      keywords: ['psicólogo', 'psicóloga', 'terapeuta', 'consulta', 'cita', 'profesional', 'hablar con alguien'],
      response: 'Tenemos excelentes profesionales disponibles:\n- Dra. Laura Gómez (Psicóloga clínica)\n- Dr. Andrés Ruiz (Psicólogo educativo)\n- Dra. Natalia Pérez (Terapeuta ocupacional)\n¿Te gustaría agendar una cita con alguno de ellos?',
      link: '#consultas'
    },
    
    pai: {
      keywords: ['pai', 'facultad', 'contacto', 'ayuda utp', 'apoyo utp'],
      response: 'Cada facultad de la UTP tiene su propio Programa de Atención Integral (PAI) con profesionales dedicados. ¿De qué facultad eres para conectarte con tu PAI correspondiente?',
      link: '#ayuda'
    }
  },
  
  techniques: {
    breathing: {
      keywords: ['respiración', 'respirar', 'ejercicio', 'calmarme', 'relajarme'],
      response: '🧘 Hagamos un ejercicio de respiración juntos:\n\n1️⃣ Inhala profundamente por la nariz contando hasta 4\n2️⃣ Mantén el aire contando hasta 4\n3️⃣ Exhala lentamente por la boca contando hasta 6\n4️⃣ Repite 5 veces\n\n¿Cómo te sientes después de intentarlo?'
    },
    
    grounding: {
      keywords: ['grounding', 'presente', 'aquí y ahora', 'mindfulness'],
      response: '🌿 Técnica de grounding 5-4-3-2-1:\n\n5 cosas que VES\n4 cosas que TOCAS\n3 cosas que ESCUCHAS\n2 cosas que HUELES\n1 cosa que SABOREAS\n\nEsto te ayudará a conectar con el presente.'
    },
    
    gratitude: {
      keywords: ['gratitud', 'agradecer', 'positivo', 'positiva'],
      response: '✨ La gratitud transforma la perspectiva. Intenta escribir 3 cosas por las que estés agradecido/a hoy, por pequeñas que sean. ¿Quieres compartir alguna conmigo?'
    }
  },
  
  general: {
    thanks: {
      keywords: ['gracias', 'muchas gracias', 'te agradezco', 'agradecido', 'agradecida'],
      responses: [
        'De nada, es un placer ayudarte 😊 Recuerda que siempre puedes volver cuando lo necesites.',
        'Para eso estoy aquí. Cuidar de tu bienestar es importante. ¿Hay algo más en lo que pueda apoyarte?',
        'Me alegra poder ayudarte. Tu bienestar emocional es prioridad. No dudes en contactarme cuando lo necesites.'
      ]
    },
    
    goodbye: {
      keywords: ['adiós', 'chao', 'hasta luego', 'nos vemos', 'me voy'],
      responses: [
        'Hasta pronto! 👋 Cuídate mucho y recuerda que siempre estoy aquí si me necesitas.',
        'Que tengas un excelente día! 🌟 No olvides cuidar de ti mismo/a.',
        'Nos vemos! 😊 Recuerda que tu bienestar es importante. Vuelve cuando quieras.'
      ]
    },
    
    help: {
      keywords: ['ayuda', 'qué puedes hacer', 'cómo funciona', 'comandos', 'opciones'],
      response: '🤖 Puedo ayudarte con:\n\n💬 Hablar sobre tus emociones\n📚 Recomendarte recursos y guías\n👥 Conectarte con profesionales\n🧘 Guiarte en técnicas de relajación\n📞 Darte información de contacto\n🎧 Sugerirte podcasts\n\nSimplemente escríbeme lo que necesites en lenguaje natural.'
    }
  }
};

// ========== AI Response Engine ==========
class AIAssistant {
  constructor() {
    this.conversationHistory = this.loadHistory();
    this.userProfile = this.loadUserProfile();
    this.initializeConversation();
  }
  
  initializeConversation() {
    if (!aiState.conversationId) {
      aiState.conversationId = this.generateConversationId();
      localStorage.setItem(AI_STORAGE_KEYS.CONVERSATION_ID, aiState.conversationId);
    }
    console.log('AI Assistant initialized:', AI_CONFIG.name, 'v' + AI_CONFIG.version);
  }
  
  generateConversationId() {
    return 'conv_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
  
  // ========== Message Processing ==========
  async processMessage(userMessage) {
    if (!userMessage || !userMessage.trim()) {
      return null;
    }
    
    const message = userMessage.trim().toLowerCase();
    aiState.messageCount++;
    aiState.lastInteraction = new Date().toISOString();
    
    // Save user message
    this.addToHistory('user', userMessage);
    
    // Analyze sentiment
    const sentiment = this.analyzeSentiment(message);
    aiState.currentEmotion = sentiment.emotion;
    
    // Check for crisis situations
    if (sentiment.urgent || sentiment.critical) {
      const crisisResponse = await this.handleCrisis(message);
      this.addToHistory('assistant', crisisResponse);
      return {
        text: crisisResponse,
        emotion: sentiment.emotion,
        urgent: true,
        critical: sentiment.critical || false
      };
    }
    
    // Generate contextual response
    const response = await this.generateResponse(message, sentiment);
    this.addToHistory('assistant', response.text);
    
    return response;
  }
  
  // ========== Sentiment Analysis ==========
  analyzeSentiment(message) {
    let emotion = 'neutral';
    let urgency = 0;
    let isCritical = false;
    
    // Check for crisis keywords
    for (const keyword of KNOWLEDGE_BASE.mentalHealth.crisis.keywords) {
      if (message.includes(keyword)) {
        emotion = 'crisis';
        urgency = 10;
        isCritical = true;
        break;
      }
    }
    
    // Check for depression
    if (!isCritical) {
      for (const keyword of KNOWLEDGE_BASE.mentalHealth.depression.keywords) {
        if (message.includes(keyword)) {
          emotion = 'depressed';
          urgency = 8;
          break;
        }
      }
    }
    
    // Check for anxiety
    if (urgency < 8) {
      for (const keyword of KNOWLEDGE_BASE.mentalHealth.anxiety.keywords) {
        if (message.includes(keyword)) {
          emotion = 'anxious';
          urgency = 6;
          break;
        }
      }
    }
    
    // Check for stress
    if (urgency < 6) {
      for (const keyword of KNOWLEDGE_BASE.mentalHealth.stress.keywords) {
        if (message.includes(keyword)) {
          emotion = 'stressed';
          urgency = 4;
          break;
        }
      }
    }
    
    // Check for burnout
    if (urgency < 6) {
      for (const keyword of KNOWLEDGE_BASE.mentalHealth.burnout.keywords) {
        if (message.includes(keyword)) {
          emotion = 'burnout';
          urgency = 7;
          break;
        }
      }
    }
    
    // Check for positive emotions
    const positiveKeywords = ['bien', 'feliz', 'contento', 'contenta', 'alegre', 'mejor', 'genial', 'excelente'];
    for (const keyword of positiveKeywords) {
      if (message.includes(keyword)) {
        emotion = 'positive';
        urgency = 0;
        break;
      }
    }
    
    return {
      emotion,
      urgency,
      urgent: urgency >= 7,
      critical: isCritical
    };
  }
  
  // ========== Crisis Handling ==========
  async handleCrisis(message) {
    console.warn('CRISIS DETECTED:', message);
    
    // Get crisis response
    const responses = KNOWLEDGE_BASE.mentalHealth.crisis.responses;
    const response = responses[Math.floor(Math.random() * responses.length)];
    
    // Log crisis for potential follow-up
    this.logCrisisEvent(message);
    
    return response;
  }
  
  logCrisisEvent(message) {
    const crisisLog = {
      timestamp: new Date().toISOString(),
      message: message,
      conversationId: aiState.conversationId,
      userId: this.userProfile?.email || 'anonymous'
    };
    
    console.error('CRISIS EVENT LOGGED:', crisisLog);
    
    // In a real application, this would alert professionals
    // For now, we'll store it locally
    const crisisHistory = JSON.parse(localStorage.getItem('teachmental_crisis_log') || '[]');
    crisisHistory.push(crisisLog);
    localStorage.setItem('teachmental_crisis_log', JSON.stringify(crisisHistory));
  }
  
  // ========== Response Generation ==========
  async generateResponse(message, sentiment) {
    let response = '';
    let resources = [];
    let urgent = false;
    
    // Check for greetings
    const greetingKeywords = ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'hey', 'saludos'];
    if (greetingKeywords.some(kw => message.includes(kw)) && aiState.messageCount <= 2) {
      response = KNOWLEDGE_BASE.greetings[Math.floor(Math.random() * KNOWLEDGE_BASE.greetings.length)];
      return { text: response, emotion: 'friendly', resources, urgent };
    }
    
    // Check for thanks
    if (KNOWLEDGE_BASE.general.thanks.keywords.some(kw => message.includes(kw))) {
      response = KNOWLEDGE_BASE.general.thanks.responses[Math.floor(Math.random() * KNOWLEDGE_BASE.general.thanks.responses.length)];
      return { text: response, emotion: 'grateful', resources, urgent };
    }
    
    // Check for goodbye
    if (KNOWLEDGE_BASE.general.goodbye.keywords.some(kw => message.includes(kw))) {
      response = KNOWLEDGE_BASE.general.goodbye.responses[Math.floor(Math.random() * KNOWLEDGE_BASE.general.goodbye.responses.length)];
      return { text: response, emotion: 'farewell', resources, urgent };
    }
    
    // Check for help request
    if (KNOWLEDGE_BASE.general.help.keywords.some(kw => message.includes(kw))) {
      response = KNOWLEDGE_BASE.general.help.response;
      return { text: response, emotion: 'helpful', resources, urgent };
    }
    
    // Check mental health topics
    for (const [topic, data] of Object.entries(KNOWLEDGE_BASE.mentalHealth)) {
      if (data.keywords && data.keywords.some(kw => message.includes(kw))) {
        response = data.responses[Math.floor(Math.random() * data.responses.length)];
        resources = data.resources || [];
        urgent = data.urgent || false;
        return { text: response, emotion: sentiment.emotion, resources, urgent };
      }
    }
    
    // Check for resource requests
    for (const [type, data] of Object.entries(KNOWLEDGE_BASE.resources)) {
      if (data.keywords && data.keywords.some(kw => message.includes(kw))) {
        response = data.response;
        resources = [data.link];
        return { text: response, emotion: 'informative', resources, urgent };
      }
    }
    
    // Check for techniques
    for (const [technique, data] of Object.entries(KNOWLEDGE_BASE.techniques)) {
      if (data.keywords && data.keywords.some(kw => message.includes(kw))) {
        response = data.response;
        return { text: response, emotion: 'supportive', resources, urgent };
      }
    }
    
    // Default empathetic response with context
    response = await this.generateContextualResponse(message, sentiment);
    
    return { text: response, emotion: sentiment.emotion, resources, urgent };
  }
  
  // ========== Contextual Response ==========
  async generateContextualResponse(message, sentiment) {
    const empathicResponses = [
      'Entiendo lo que me dices. ¿Podrías contarme un poco más sobre cómo te sientes?',
      'Te escucho. Es importante que expreses lo que sientes. ¿Hay algo específico que te preocupe?',
      'Gracias por compartir esto conmigo. ¿Cómo puedo ayudarte mejor con lo que estás experimentando?',
      'Comprendo que esto puede ser difícil. Estoy aquí para apoyarte. ¿Qué más te gustaría conversar?',
      'Tu bienestar es importante. ¿Te gustaría explorar algunos recursos que podrían ayudarte, o prefieres seguir conversando?'
    ];
    
    // Add context based on emotion
    let contextualAddition = '';
    
    if (sentiment.emotion === 'stressed' || sentiment.emotion === 'anxious') {
      contextualAddition = '\n\nSi lo deseas, puedo sugerirte técnicas de relajación o conectarte con un profesional.';
    } else if (sentiment.emotion === 'burnout') {
      contextualAddition = '\n\nEl agotamiento docente es común. Tenemos recursos especializados y profesionales que pueden ayudarte.';
    } else if (sentiment.emotion === 'depressed') {
      contextualAddition = '\n\nTe recomiendo hablar con un profesional. Puedo mostrarte nuestros servicios de salud mental disponibles.';
    }
    
    const baseResponse = empathicResponses[Math.floor(Math.random() * empathicResponses.length)];
    return baseResponse + contextualAddition;
  }
  
  // ========== History Management ==========
  loadHistory() {
    try {
      const history = localStorage.getItem(AI_STORAGE_KEYS.CHAT_HISTORY);
      return history ? JSON.parse(history) : [];
    } catch (e) {
      console.error('Error loading chat history:', e);
      return [];
    }
  }
  
  addToHistory(role, content) {
    const message = {
      role,
      content,
      timestamp: new Date().toISOString(),
      conversationId: aiState.conversationId
    };
    
    this.conversationHistory.push(message);
    
    // Keep only last maxHistory messages
    if (this.conversationHistory.length > AI_CONFIG.maxHistory) {
      this.conversationHistory = this.conversationHistory.slice(-AI_CONFIG.maxHistory);
    }
    
    this.saveHistory();
  }
  
  saveHistory() {
    try {
      localStorage.setItem(AI_STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(this.conversationHistory));
    } catch (e) {
      console.error('Error saving chat history:', e);
    }
  }
  
  clearHistory() {
    this.conversationHistory = [];
    localStorage.removeItem(AI_STORAGE_KEYS.CHAT_HISTORY);
    console.log('Chat history cleared');
  }
  
  getHistory() {
    return this.conversationHistory;
  }
  
  // ========== User Profile ==========
  loadUserProfile() {
    try {
      const currentUser = localStorage.getItem('teachmental_current_user');
      return currentUser ? JSON.parse(currentUser) : null;
    } catch (e) {
      return null;
    }
  }
  
  // ========== Statistics ==========
  getStatistics() {
    return {
      messageCount: aiState.messageCount,
      conversationId: aiState.conversationId,
      currentEmotion: aiState.currentEmotion,
      lastInteraction: aiState.lastInteraction,
      historyLength: this.conversationHistory.length
    };
  }
}

// ========== Export ==========
// Create singleton instance
const aiAssistant = new AIAssistant();

// Export to window for use in app.js
window.aiAssistant = aiAssistant;
window.AIAssistant = AIAssistant;
window.AI_CONFIG = AI_CONFIG;

// Also support module exports for compatibility
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { aiAssistant, AIAssistant, AI_CONFIG };
}

console.log('✓ AI Assistant Module loaded successfully');
