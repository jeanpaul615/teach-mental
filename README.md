# Teach Mental - Sistema de Autenticación

Sistema de login y registro funcional para la plataforma Teach Mental, diseñado para ser desplegado en GitHub Pages.

## 🚀 Características

- ✅ Sistema de registro de usuarios
- ✅ Sistema de inicio de sesión
- ✅ Validación de formularios en tiempo real
- ✅ Almacenamiento local con LocalStorage
- ✅ Panel de usuario (Dashboard)
- ✅ Página de perfil completa con edición
- ✅ Cambio de contraseña
- ✅ Preferencias de usuario
- ✅ Gestión de sesiones
- ✅ Navegación responsive con menú móvil
- ✅ Diseño responsive y moderno
- ✅ Compatible con GitHub Pages
- ✅ Sin backend requerido

## 📁 Estructura del Proyecto

```
Joan/
├── index.html              # Landing page principal
├── css/
│   ├── styles.css          # Estilos de la landing
│   └── auth.css            # Estilos de autenticación y perfil
├── js/
│   ├── app.js              # JavaScript de la landing
│   ├── auth.js             # Sistema de autenticación
│   └── profile.js          # Funcionalidad de perfil
├── pages/
│   ├── login.html          # Página de inicio de sesión
│   ├── register.html       # Página de registro
│   ├── dashboard.html      # Panel de usuario
│   └── profile.html        # Página de perfil
├── .gitignore              # Archivos ignorados por git
└── README.md               # Este archivo
```

## 🎯 Credenciales de Prueba

Para probar el sistema sin registrarte, usa estas credenciales:

- **Email:** demo@teachmental.com
- **Contraseña:** demo123

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y animaciones
- **JavaScript (Vanilla)** - Lógica de autenticación
- **LocalStorage** - Persistencia de datos

## 📦 Despliegue en GitHub Pages

### Opción 1: Desde la Web de GitHub

1. **Crear un repositorio nuevo en GitHub**
   - Ve a https://github.com/new
   - Nombre del repositorio: `teach-mental` (o el nombre que prefieras)
   - Marca como "Public"
   - Click en "Create repository"

2. **Subir los archivos**
   - Click en "uploading an existing file"
   - Arrastra todos los archivos del proyecto
   - Click en "Commit changes"

3. **Activar GitHub Pages**
   - Ve a Settings → Pages
   - En "Source" selecciona "main" branch
   - Click en "Save"
   - Tu sitio estará disponible en: `https://tu-usuario.github.io/teach-mental/`

### Opción 2: Desde la Terminal (Git)

```powershell
# 1. Inicializar repositorio local
cd "C:\Users\jeanp\Desktop\Joan"
git init

# 2. Agregar todos los archivos
git add .

# 3. Hacer el primer commit
git commit -m "Initial commit - Teach Mental Auth System"

# 4. Conectar con GitHub (reemplaza con tu URL)
git remote add origin https://github.com/tu-usuario/teach-mental.git

# 5. Subir los archivos
git branch -M main
git push -u origin main

# 6. GitHub Pages se activará automáticamente
```

## 🔧 Cómo Funciona

### Sistema de Autenticación

1. **Registro de Usuarios**
   - Los usuarios se registran con nombre completo, email y contraseña
   - Las contraseñas deben tener mínimo 6 caracteres
   - El email debe ser único
   - Los datos se guardan en LocalStorage

2. **Inicio de Sesión**
   - Validación de credenciales contra los usuarios registrados
   - Opción de "Recordarme"
   - Usuario demo pre-configurado
   - Redirección automática al dashboard

3. **Gestión de Sesión**
   - La sesión se mantiene en LocalStorage
   - El usuario puede cerrar sesión desde el dashboard
   - Redirección automática si no está autenticado

### LocalStorage

Los datos se almacenan con las siguientes claves:

- `teachmental_users` - Array de usuarios registrados
- `teachmental_current_user` - Usuario actualmente logueado
- `teachmental_remember_me` - Preferencia de recordar sesión
- `teachmental_profile_data` - Datos adicionales del perfil (teléfono, institución, bio, preferencias)

## 🎯 Funcionalidades del Perfil

### Información Personal
- Editar nombre completo
- Ver email (no editable)
- Agregar teléfono
- Agregar institución educativa
- Escribir biografía personal
- Avatar con iniciales automáticas

### Seguridad
- Cambio de contraseña
- Verificación de contraseña actual
- Validación de nueva contraseña
- Confirmación de contraseña

### Preferencias
- Notificaciones por correo
- Recordatorios de citas
- Newsletter mensual
- Perfil público/privado
- Seguimiento de actividad

## 🎨 Características de Diseño

- **Paleta de colores coherente** con la landing page
- **Iconos SVG** para una experiencia visual consistente
- **Animaciones suaves** para transiciones
- **Validación visual** de formularios (rojo para errores, verde para éxito)
- **Responsive design** que funciona en móviles, tablets y desktop
- **Mensajes de error y éxito** claros y contextuales
- **Navegación móvil** con menú hamburguesa
- **Sistema de pestañas** en la página de perfil
- **Avatar con iniciales** generado automáticamente
- **Dropdown menu** para acciones del usuario

## 🔒 Seguridad

⚠️ **IMPORTANTE**: Este sistema está diseñado para fines educativos y de demostración.

**Limitaciones de seguridad:**

- Las contraseñas se almacenan en texto plano en LocalStorage
- No hay encriptación de datos
- No hay protección contra ataques XSS o CSRF
- No es adecuado para producción con datos reales

**Para producción, considera:**

- Usar un backend real con base de datos
- Implementar hash de contraseñas (bcrypt)
- Usar HTTPS
- Implementar tokens JWT
- Añadir autenticación de dos factores
- Sanitizar entradas de usuario

## 🧪 Pruebas Locales

Para probar localmente antes de desplegar:

1. **Usando VS Code Live Server:**
   - Instala la extensión "Live Server"
   - Click derecho en `index.html`
   - Selecciona "Open with Live Server"

2. **Usando Python:**
   ```powershell
   # Python 3
   python -m http.server 8000
   ```
   Luego abre: http://localhost:8000

3. **Abriendo directamente:**
   - Doble click en `index.html`
   - ⚠️ Algunas funcionalidades pueden no funcionar por políticas CORS

## 📝 Flujo de Usuario

```
Landing (index.html)
    ↓
    ├─→ Click "Registrarse" → pages/register.html
    │       ↓
    │   Crear cuenta → Auto login → pages/dashboard.html
    │
    └─→ Click "Iniciar sesión" → pages/login.html
            ↓
        Ingresar credenciales → pages/dashboard.html
            ↓
        ├─→ Ver estadísticas y actividad reciente
        ├─→ Acceso rápido a consultas y guías
        └─→ Ir a Mi Perfil → pages/profile.html
                ↓
            ├─→ Editar información personal
            ├─→ Cambiar contraseña
            └─→ Ajustar preferencias y privacidad
                    ↓
                Cerrar sesión → pages/login.html
```

## 🐛 Solución de Problemas

### Los datos no se guardan
- Verifica que tu navegador permita LocalStorage
- Prueba en modo incógnito puede perder datos al cerrar
- Limpia el cache si hay problemas

### No puedo iniciar sesión
- Usa las credenciales demo: demo@teachmental.com / demo123
- Verifica que el email esté bien escrito
- La contraseña debe tener al menos 6 caracteres

### GitHub Pages no muestra el sitio
- Espera 1-2 minutos después de activar Pages
- Verifica que el branch sea "main"
- Asegúrate que index.html esté en la raíz

## 🚀 Mejoras Futuras

- [x] Recuperación de contraseña (simulado)
- [x] Edición de perfil
- [x] Navegación responsive
- [ ] Subir foto de perfil
- [ ] Integración con backend real
- [ ] OAuth (Google, Facebook)
- [ ] Verificación de email
- [ ] Tema oscuro/claro
- [ ] Notificaciones push

## 📄 Licencia

Este proyecto es de código abierto y está disponible para uso educativo.

## 👨‍💻 Autor

Creado para Teach Mental - Cuidar a quienes enseñan

---

**¿Necesitas ayuda?** Abre un issue en el repositorio de GitHub.
