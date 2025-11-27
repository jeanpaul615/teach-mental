# 🤖 MentalBot - Asistente de IA para Salud Mental

## ✨ Características Principales

### 1. **Análisis de Sentimientos Inteligente**
El asistente detecta automáticamente el estado emocional del usuario basándose en las palabras clave:

- 😰 **Estrés**: Detecta palabras como "estresado", "agobiado", "presión", "tensión"
- 😨 **Ansiedad**: Identifica "ansiedad", "nervios", "preocupado", "miedo"
- 😔 **Depresión**: Reconoce "deprimido", "triste", "soledad", "sin esperanza"
- 🔥 **Burnout**: Detecta "agotado", "cansado", "sin energía", "desmotivado"
- 🚨 **Crisis**: Identifica situaciones urgentes que requieren atención inmediata

### 2. **Respuestas Contextuales**
Responde de manera inteligente según el contexto:

```javascript
// Ejemplos de mensajes y respuestas:

Usuario: "me siento estresado"
Bot: "Entiendo que el estrés puede ser abrumador. Te recomiendo probar 
      algunas técnicas de respiración profunda. ¿Te gustaría que te 
      guíe en un ejercicio rápido?"

Usuario: "tengo ansiedad"
Bot: "La ansiedad es una respuesta natural, pero entiendo que puede 
      ser difícil de manejar. ¿Has considerado hablar con un profesional? 
      Tenemos psicólogos disponibles en nuestra sección de consultas."

Usuario: "estoy muy cansado"
Bot: "El síndrome de burnout es muy real entre docentes. Reconocer 
      que necesitas apoyo es un gran primer paso. ¿Has pensado en tomar 
      un descanso o hablar con un terapeuta ocupacional?"
```

### 3. **Base de Conocimientos Completa**
El bot tiene conocimiento sobre:

#### 📚 Recursos Disponibles
- **Podcasts**: Marian Rojas Estapé, Entiende tu mente, Juan Pablo Raba
- **Guías MEN**: Lineamientos, herramientas, buenas prácticas
- **Consultas**: Psicólogos clínicos, terapeutas ocupacionales
- **PAI UTP**: Canales de atención por facultad

#### 🧘 Técnicas de Bienestar
- **Respiración**: Ejercicio 4-4-6 guiado
- **Grounding**: Técnica 5-4-3-2-1 para conectar con el presente
- **Gratitud**: Ejercicios de agradecimiento

### 4. **Sistema de Emergencia**
Protocolo especial para situaciones críticas:

```javascript
// Palabras de alerta crítica:
['suicidio', 'morir', 'acabar', 'terminar todo', 'no puedo más']

// Respuesta automática con contactos de emergencia:
🚨 EMERGENCIA
- Línea Nacional: 106 (24/7)
- Emergencia UTP: 7411
- WhatsApp Salud Mental: 3007548933
```

### 5. **Historial Persistente**
- Guarda las últimas 20 conversaciones
- Persiste entre sesiones usando localStorage
- ID único por conversación

## 🔧 Configuración Técnica

### Archivos Principales

```
js/
├── ai-assistant.js  (Motor de IA - 800+ líneas)
└── app.js          (Integración UI)
```

### Estructura del Código

```javascript
// Configuración
const AI_CONFIG = {
  name: 'MentalBot',
  version: '2.0',
  maxHistory: 20,
  typingSpeed: 30,
  sentimentAnalysis: true,
  contextAware: true
};

// Clase Principal
class AIAssistant {
  // Procesamiento de mensajes
  async processMessage(userMessage)
  
  // Análisis de sentimientos
  analyzeSentiment(message)
  
  // Generación de respuestas
  async generateResponse(message, sentiment)
  
  // Manejo de crisis
  async handleCrisis(message)
  
  // Gestión de historial
  getHistory()
  clearHistory()
  
  // Estadísticas
  getStatistics()
}
```

## 🎯 Casos de Uso

### Ejemplo 1: Manejo de Estrés
```
Usuario: "Estoy muy estresado con el trabajo"
Bot: "El estrés docente es muy común. ¿Has intentado establecer 
      límites claros entre tu trabajo y tiempo personal? Puedo 
      darte algunos consejos prácticos."
```

### Ejemplo 2: Solicitud de Recursos
```
Usuario: "necesito ayuda de un psicólogo"
Bot: "Tenemos excelentes profesionales disponibles:
     - Dra. Laura Gómez (Psicóloga clínica)
     - Dr. Andrés Ruiz (Psicólogo educativo)
     - Dra. Natalia Pérez (Terapeuta ocupacional)
     ¿Te gustaría agendar una cita con alguno de ellos?"
```

### Ejemplo 3: Técnicas de Relajación
```
Usuario: "quiero relajarme"
Bot: "🧘 Hagamos un ejercicio de respiración juntos:
     1️⃣ Inhala profundamente por la nariz contando hasta 4
     2️⃣ Mantén el aire contando hasta 4
     3️⃣ Exhala lentamente por la boca contando hasta 6
     4️⃣ Repite 5 veces
     ¿Cómo te sientes después de intentarlo?"
```

### Ejemplo 4: Búsqueda de Podcasts
```
Usuario: "dame podcasts sobre salud mental"
Bot: "Tenemos excelentes podcasts sobre salud mental. Te recomiendo 
     especialmente 'El podcast de Marian Rojas Estapé' para gestión 
     emocional, y 'Entiende tu mente' para psicología práctica. 
     ¿Te gustaría explorar nuestra sección de podcasts?"
```

## 🚀 Capacidades Avanzadas

### 1. Detección de Emociones
- **Neutral**: Conversación general
- **Positive**: Gratitud, alegría, mejoría
- **Stressed**: Tensión, agobio, presión
- **Anxious**: Nervios, preocupación, miedo
- **Depressed**: Tristeza, soledad, desesperanza
- **Burnout**: Agotamiento, desmotivación
- **Crisis**: Situaciones de emergencia

### 2. Respuestas Dinámicas
- No repite la misma respuesta dos veces consecutivas
- Aleatoriedad en respuestas para naturalidad
- Considera el contexto de mensajes anteriores

### 3. Integración con la Plataforma
- Links directos a secciones: `#consultas`, `#guias`, `#podcast`, `#ayuda`
- Cierra el chat al hacer clic en enlaces internos
- Sincroniza con el perfil de usuario

### 4. Indicadores Visuales
- Typing indicator mientras procesa
- Animaciones de entrada de mensajes
- Notificación visual para mensajes urgentes (header rojo)
- Avatares diferenciados (usuario vs bot)

## 📊 Estadísticas y Monitoreo

El asistente mantiene registro de:

```javascript
{
  messageCount: 15,              // Total de mensajes procesados
  conversationId: "conv_1234567", // ID único de sesión
  currentEmotion: "stressed",     // Emoción actual detectada
  lastInteraction: "2025-11-26T20:30:00", // Última interacción
  historyLength: 10               // Mensajes en historial
}
```

### Registro de Crisis
Eventos críticos se guardan separadamente en `teachmental_crisis_log`:

```javascript
{
  timestamp: "2025-11-26T20:30:00",
  message: "texto del usuario",
  conversationId: "conv_1234567",
  userId: "user@example.com"
}
```

## 🧪 Testing

### Archivo de Prueba
Abre `test-ai.html` para probar todas las funcionalidades:

1. **Test de Mensajes**: Envía mensajes personalizados
2. **Pruebas Rápidas**: Botones para casos comunes
3. **Ver Historial**: Revisa conversaciones pasadas
4. **Estadísticas**: Métricas en tiempo real
5. **Limpiar Datos**: Reset del historial

### Consola del Navegador
Monitorea el funcionamiento:

```javascript
// Ver instancia del asistente
console.log(window.aiAssistant);

// Procesar mensaje manualmente
await window.aiAssistant.processMessage("hola");

// Ver historial
window.aiAssistant.getHistory();

// Ver estadísticas
window.aiAssistant.getStatistics();

// Limpiar historial
window.aiAssistant.clearHistory();
```

## 🔐 Almacenamiento Local

### LocalStorage Keys
```javascript
'teachmental_chat_history'      // Historial de conversaciones
'teachmental_ai_preferences'    // Preferencias del usuario
'teachmental_conversation_id'   // ID de sesión actual
'teachmental_crisis_log'        // Registro de eventos críticos
```

## 🎨 Personalización

### Modificar Respuestas
Edita `KNOWLEDGE_BASE` en `ai-assistant.js`:

```javascript
const KNOWLEDGE_BASE = {
  mentalHealth: {
    stress: {
      keywords: ['...'],    // Agrega palabras clave
      responses: ['...'],   // Agrega respuestas
      resources: ['...']    // Agrega recursos
    }
  }
}
```

### Ajustar Configuración
Modifica `AI_CONFIG`:

```javascript
const AI_CONFIG = {
  name: 'MentalBot',           // Nombre del bot
  version: '2.0',              // Versión
  maxHistory: 20,              // Máx mensajes guardados
  typingSpeed: 30,             // ms por caracter
  sentimentAnalysis: true,     // Activar análisis
  contextAware: true           // Respuestas contextuales
};
```

## 🌟 Mejores Prácticas

1. **Privacidad**: El bot NO envía datos a servidores externos
2. **Local First**: Todo funciona offline después de cargar
3. **Emergencias**: Deriva a profesionales en situaciones críticas
4. **Empatía**: Lenguaje cálido y de apoyo
5. **Recursos**: Siempre ofrece recursos complementarios

## 📝 Notas de Desarrollo

### ✅ Implementado
- [x] Análisis de sentimientos
- [x] Base de conocimientos completa
- [x] Historial persistente
- [x] Detección de crisis
- [x] Respuestas contextuales
- [x] Integración con UI
- [x] Typing indicators
- [x] Estadísticas
- [x] Enlaces a recursos

### 🔜 Mejoras Futuras Posibles
- [ ] Integración con API real (OpenAI, etc.)
- [ ] Machine learning para mejores respuestas
- [ ] Análisis de sentimientos más sofisticado
- [ ] Notificaciones push
- [ ] Exportar conversaciones
- [ ] Tema personalizable
- [ ] Modo voz (speech-to-text)
- [ ] Multi-idioma

## 🆘 Soporte

Para problemas o mejoras:
1. Revisa la consola del navegador (`F12`)
2. Usa `test-ai.html` para diagnóstico
3. Verifica que `ai-assistant.js` se carga antes de `app.js`
4. Limpia localStorage si hay problemas: `localStorage.clear()`

---

**Versión**: 2.0  
**Última actualización**: Noviembre 26, 2025  
**Desarrollado para**: Teach Mental - UTP
