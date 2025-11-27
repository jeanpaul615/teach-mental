# 🤖 Asistente de IA - Teach Mental

## Descripción General

El asistente de IA de Teach Mental es un chatbot avanzado especializado en salud mental para docentes, con capacidades de análisis de sentimientos, detección de crisis y respuestas contextuales inteligentes.

---

## ✨ Características Principales

### 1. **Análisis de Sentimientos**
- Detecta automáticamente el estado emocional del usuario
- Categorías: neutral, positivo, estresado, ansioso, deprimido, burnout, crisis
- Ajusta las respuestas según el nivel de urgencia detectado

### 2. **Detección de Crisis**
- **Palabras clave críticas** monitoreadas 24/7
- **Respuesta inmediata** con números de emergencia:
  - Línea 106 (Nacional, 24/7)
  - Emergencia UTP: 7411
  - Área de Salud Integral UTP
- **Registro de eventos** para seguimiento profesional

### 3. **Base de Conocimientos Extensa**

#### Salud Mental
- **Estrés**: Técnicas de manejo, respiración, límites trabajo-vida
- **Ansiedad**: Ejercicios de grounding, técnicas de respiración
- **Burnout**: Reconocimiento, descanso, terapia ocupacional
- **Depresión**: Conexión con psicólogos, recursos especializados

#### Recursos UTP
- **PAI por Facultad**: 11 facultades con contactos específicos
- **Profesionales**: Psicólogos clínicos, educativos, terapeutas
- **Materiales**: Guías MEN, podcasts, documentos oficiales

#### Técnicas de Bienestar
- **Respiración 4-4-6**: Inhalar 4s, mantener 4s, exhalar 6s
- **Grounding 5-4-3-2-1**: Técnica de conexión con el presente
- **Gratitud**: Ejercicios de perspectiva positiva

### 4. **Interfaz Inteligente**
- **Historial persistente**: Guarda las últimas 20 conversaciones
- **Indicador de escritura**: Muestra cuando el bot está procesando
- **Animaciones fluidas**: Experiencia natural y agradable
- **Responsive**: Funciona perfectamente en móvil y escritorio
- **Timestamps**: Marca temporal en cada mensaje
- **Auto-scroll**: Se desplaza automáticamente a nuevos mensajes

### 5. **Respuestas Contextuales**
- Entiende lenguaje natural (español)
- Reconoce sinónimos y variaciones
- Ofrece recursos relevantes según el tema
- Sugiere acciones concretas y enlaces internos

---

## 🎯 Capacidades del Asistente

### Puede ayudar con:
- 💬 Escuchar y validar emociones
- 📚 Recomendar recursos oficiales (MEN, UTP)
- 👥 Conectar con profesionales específicos
- 🧘 Enseñar técnicas de relajación en tiempo real
- 📞 Proporcionar contactos de emergencia
- 🎧 Sugerir podcasts de salud mental
- 🏫 Dirigir al PAI de cada facultad
- 📖 Compartir guías y materiales de apoyo

### Temas que maneja:
- Estrés laboral docente
- Ansiedad y preocupaciones
- Agotamiento y burnout
- Depresión y tristeza
- Técnicas de mindfulness
- Recursos educativos
- Consultas profesionales
- Canales de ayuda institucional

---

## 🔧 Arquitectura Técnica

### Componentes Principales

#### 1. **ai-assistant.js** (Motor de IA)
```javascript
class AIAssistant {
  - processMessage(userMessage)     // Procesa entrada del usuario
  - analyzeSentiment(message)       // Analiza estado emocional
  - handleCrisis(message)           // Gestiona situaciones urgentes
  - generateResponse(message)       // Genera respuesta contextual
  - loadHistory() / saveHistory()   // Persistencia de conversaciones
}
```

#### 2. **app.js** (Integración UI)
```javascript
- initializeChat()           // Inicializa interfaz
- sendMessage()              // Envía mensaje del usuario
- addMessageToChat()         // Añade mensaje al chat
- showTypingIndicator()      // Muestra "escribiendo..."
- loadChatHistory()          // Carga historial previo
```

#### 3. **styles.css** (Estilos Mejorados)
- `.chat-window`: 380px × 600px (responsive)
- `.chat-messages`: Scroll personalizado
- `.user-message` / `.assistant-message`: Estilos diferenciados
- `.typing-indicator`: Animación de puntos
- Animaciones: slideIn, fadeIn, typingAnimation

---

## 💾 Almacenamiento (LocalStorage)

### Keys utilizadas:
```javascript
teachmental_chat_history          // Últimas 20 conversaciones
teachmental_ai_preferences        // Preferencias del usuario
teachmental_conversation_id       // ID única de sesión
teachmental_crisis_log            // Registro de eventos críticos
```

### Estructura de mensajes:
```javascript
{
  role: 'user' | 'assistant',
  content: 'texto del mensaje',
  timestamp: '2025-11-26T...',
  conversationId: 'conv_...'
}
```

---

## 🚨 Sistema de Detección de Crisis

### Nivel de Urgencia (0-10)
- **0-3**: Normal, respuestas informativas
- **4-5**: Estrés moderado, técnicas de relajación
- **6-7**: Ansiedad/burnout, sugerir profesionales
- **8-9**: Depresión, contacto urgente recomendado
- **10**: CRISIS - Respuesta inmediata con emergencias

### Palabras Clave Críticas
```javascript
// Urgencia Máxima (nivel 10)
['suicidio', 'morir', 'acabar', 'terminar todo', 
 'no puedo más', 'quiero desaparecer']

// Alta Urgencia (nivel 8)
['depresión', 'deprimido/a', 'sin esperanza', 
 'soledad', 'vacío']

// Urgencia Media (nivel 6-7)
['ansiedad', 'ansioso/a', 'nervios', 'miedo',
 'agotado/a', 'burnout', 'desmotivado/a']
```

### Respuestas de Crisis
1. **Emoji de alerta** 🚨
2. **Líneas de emergencia claramente visibles**
3. **Mensaje de validación** ("Tu vida es valiosa")
4. **Contactos inmediatos** (106, 7411, correos)
5. **Registro del evento** para seguimiento

---

## 📊 Métricas y Analytics

El asistente registra:
- Número total de mensajes
- Emoción detectada actual
- Última interacción (timestamp)
- Longitud del historial
- Eventos de crisis (con detalles)

Acceso:
```javascript
const stats = aiAssistant.getStatistics();
console.log(stats);
```

---

## 🎨 Experiencia de Usuario

### Flujo de Conversación
1. **Usuario abre chat** → Mensaje de bienvenida automático
2. **Usuario escribe mensaje** → Se añade al historial
3. **Indicador de escritura** → Puntos animados
4. **Delay simulado** → 20ms por carácter (máx 2s)
5. **Respuesta del bot** → Animación de entrada
6. **Recursos sugeridos** → Enlaces clicables si aplica

### Elementos Visuales
- **Avatar del bot**: Círculo verde con icono de ayuda
- **Burbujas de mensaje**: Verdes (usuario), blancas (bot)
- **Timestamps**: Hora local en formato 24h
- **Links internos**: Cierran el chat y navegan a la sección
- **Botón cerrar**: X en el header del chat

### Responsive Design
- **Desktop**: 380px de ancho, esquina inferior derecha
- **Mobile**: Ancho completo menos 3rem de margen
- **Altura máxima**: 600px (400px solo mensajes)
- **Scroll suave**: Con scrollbar personalizado

---

## 🔐 Privacidad y Seguridad

### Datos Locales
- **Todo se guarda en localStorage** del navegador
- **No se envían datos a servidores externos**
- **El usuario controla su información**

### Eventos de Crisis
- Se registran localmente para potencial revisión
- Incluyen: timestamp, mensaje, ID de conversación
- En producción, deberían alertar a profesionales reales

### Privacidad del Usuario
- Identifica usuario si está logueado (email)
- Usuario anónimo si no hay sesión
- Puede borrar historial manualmente

---

## 🚀 Uso y Comandos

### Interacción Natural
El bot entiende frases como:
- "Me siento muy estresado por el trabajo"
- "Tengo ansiedad y no sé qué hacer"
- "¿Puedes recomendarme algún podcast?"
- "Necesito hablar con un psicólogo"
- "¿Dónde encuentro el PAI de mi facultad?"
- "Enséñame una técnica de respiración"

### Comandos Implícitos
- **Saludos**: Respuesta amigable de bienvenida
- **Agradecimientos**: Cierre empático
- **Despedidas**: Mensaje de cuidado y disponibilidad
- **Ayuda**: Lista de capacidades del bot

### Enlaces Internos
El bot puede sugerir:
- `#consultas` → Sección de profesionales
- `#guias` → Recursos y materiales MEN
- `#podcast` → Podcasts de salud mental
- `#ayuda` → Canales PAI por facultad

---

## 📱 Integración en el Proyecto

### Archivos Modificados/Creados
1. **js/ai-assistant.js** - Nuevo motor de IA
2. **js/app.js** - Actualizado con integración
3. **css/styles.css** - Estilos mejorados del chat
4. **index.html** - Estructura del chat actualizada

### Scripts a Cargar (en orden)
```html
<script src="js/ai-assistant.js"></script>
<script src="js/app.js"></script>
```

### Inicialización Automática
- El chat se inicializa al primer clic en el FAB
- Carga historial automáticamente si existe
- Muestra mensaje de bienvenida en primera sesión

---

## 🧪 Testing

### Escenarios de Prueba

#### 1. Conversación Normal
```
Usuario: "Hola, ¿cómo estás?"
Bot: [Saludo amigable]

Usuario: "Me siento un poco estresado"
Bot: [Reconocimiento + técnicas de relajación]
```

#### 2. Solicitud de Recursos
```
Usuario: "¿Tienen podcasts?"
Bot: [Información sobre podcasts + link a #podcast]

Usuario: "Necesito hablar con alguien"
Bot: [Lista de psicólogos + opción de agendar]
```

#### 3. Situación de Ansiedad
```
Usuario: "Tengo mucha ansiedad"
Bot: [Validación + ejercicio de respiración + contactos]
```

#### 4. **Crisis (Crítico)**
```
Usuario: "Ya no puedo más con esto"
Bot: 🚨 [Líneas de emergencia + validación urgente]
```

### Verificaciones
- ✅ Mensajes aparecen correctamente
- ✅ Historial se guarda y carga
- ✅ Indicador de escritura funciona
- ✅ Links internos navegan correctamente
- ✅ Responsive en móvil
- ✅ Detección de crisis activa
- ✅ Scroll automático funciona
- ✅ Textarea se auto-redimensiona

---

## 🔮 Mejoras Futuras Sugeridas

### Fase 2 (Corto Plazo)
- [ ] Integración con API real (OpenAI, Anthropic)
- [ ] Reconocimiento de voz (Speech-to-Text)
- [ ] Síntesis de voz (Text-to-Speech)
- [ ] Notificaciones push para seguimiento
- [ ] Modo oscuro automático

### Fase 3 (Mediano Plazo)
- [ ] Dashboard de analytics para profesionales
- [ ] Alertas automáticas a PAI en crisis
- [ ] Integración con calendario para citas
- [ ] Chatbot multilenguaje (inglés, francés)
- [ ] Sugerencias proactivas basadas en patrones

### Fase 4 (Largo Plazo)
- [ ] Machine Learning para personalización
- [ ] Integración con wearables (estrés, sueño)
- [ ] Grupos de apoyo virtuales
- [ ] Videoconsultas integradas
- [ ] App móvil nativa (iOS/Android)

---

## 📞 Soporte y Contacto

Para preguntas sobre el asistente de IA:
- **Email**: pai@utp.edu.co
- **Emergencias UTP**: 7411
- **Línea Nacional**: 106

---

## 📄 Licencia

Este asistente de IA es parte del proyecto **Teach Mental** de la Universidad Tecnológica de Pereira (UTP).

Desarrollado con ❤️ para el bienestar de los docentes.

---

**Versión**: MentalBot v2.0  
**Última actualización**: Noviembre 26, 2025  
**Estado**: ✅ Producción - Completamente funcional
