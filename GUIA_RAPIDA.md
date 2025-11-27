# 🚀 Guía Rápida de Inicio

## Primeros Pasos

### 1. Abrir la Aplicación
- Abre `index.html` en tu navegador
- O usa Live Server en VS Code

### 2. Explorar la Landing
- Navega por las secciones: Consultas, Guías, Podcast, Ayuda
- Prueba el chat flotante (botón inferior derecho)
- El menú es responsive: reduce el tamaño de la ventana para ver el menú móvil

### 3. Crear una Cuenta
- Click en "Registrarse"
- Completa el formulario:
  - Nombre completo (mínimo 3 caracteres)
  - Email válido
  - Contraseña (mínimo 6 caracteres)
  - Confirmar contraseña
  - Aceptar términos y condiciones
- Click en "Crear cuenta"
- Serás redirigido automáticamente al Dashboard

### 4. Iniciar Sesión
**Opción A: Usuario Demo**
- Click en "Iniciar sesión"
- Usa las credenciales:
  - Email: `demo@teachmental.com`
  - Contraseña: `demo123`
- Marca "Recordarme" si quieres mantener la sesión

**Opción B: Tu cuenta**
- Usa el email y contraseña que registraste

### 5. Explorar el Dashboard
Una vez dentro verás:
- **Estadísticas**: Consultas, guías leídas, podcasts escuchados
- **Acciones rápidas**: Enlaces directos a funcionalidades
- **Actividad reciente**: Historial de tus interacciones
- **Menú de usuario**: En la esquina superior derecha

### 6. Editar tu Perfil
- Click en tu nombre (esquina superior derecha)
- Selecciona "Mi perfil"
- Verás 3 pestañas:

**Información Personal**
- Edita tu nombre, teléfono, institución
- Agrega una biografía
- Click en "Guardar cambios"

**Seguridad**
- Ingresa tu contraseña actual
- Escribe una nueva contraseña
- Confírmala
- Click en "Cambiar contraseña"

**Preferencias**
- Activa/desactiva notificaciones
- Configura privacidad
- Click en "Guardar preferencias"

### 7. Navegación Móvil
En dispositivos móviles o ventanas pequeñas:
- Verás un icono de menú hamburguesa (☰)
- Click para abrir el menú de navegación
- Los enlaces se muestran verticalmente
- Click fuera del menú para cerrarlo

## 🎯 Funcionalidades Clave

### Gestión de Sesión
- **Recordarme**: Mantiene tu sesión activa
- **Cerrar sesión**: Desde el menú de usuario
- **Auto-login**: Al registrarte entras automáticamente

### Validaciones
- **Email**: Verifica formato correcto
- **Contraseña**: Mínimo 6 caracteres
- **Nombres**: Mínimo 3 caracteres
- **Coincidencia**: Las contraseñas deben coincidir

### Almacenamiento
- Todo se guarda en LocalStorage de tu navegador
- Los datos persisten entre sesiones
- Puedes borrar datos desde las herramientas del navegador

## 📱 Responsive Testing

### Probar Responsive en el Navegador
1. Abre las DevTools (F12)
2. Click en el icono de dispositivo móvil
3. Selecciona diferentes dispositivos
4. O ajusta manualmente el ancho

### Breakpoints
- **Desktop**: > 768px - Navegación completa
- **Tablet**: 768px - Grid de 2 columnas
- **Mobile**: < 768px - Menú hamburguesa, 1 columna

## 🔍 Solución Rápida de Problemas

### No puedo iniciar sesión
✅ Usa: `demo@teachmental.com` / `demo123`
✅ Verifica que el email esté bien escrito
✅ La contraseña debe tener mínimo 6 caracteres

### Los datos no se guardan
✅ Verifica que tu navegador permita LocalStorage
✅ No uses modo incógnito para datos persistentes
✅ Revisa la consola del navegador (F12) para errores

### El menú móvil no aparece
✅ Reduce el ancho de la ventana a menos de 768px
✅ Recarga la página
✅ Verifica que JavaScript esté habilitado

### No puedo cambiar la contraseña
✅ Debes ingresar la contraseña actual correcta
✅ La nueva contraseña debe tener mínimo 6 caracteres
✅ Las contraseñas nueva y confirmación deben coincidir

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `css/styles.css`:
```css
:root {
  --emerald-600: #059669;  /* Color principal */
  --emerald-700: #047857;  /* Color hover */
  /* Cambia estos valores */
}
```

### Agregar Enlaces de Navegación
Edita el `<nav>` en cada página HTML:
```html
<nav class="nav-desktop" id="navMenu">
  <a href="../index.html">Inicio</a>
  <a href="dashboard.html">Mi Panel</a>
  <a href="profile.html">Mi Perfil</a>
  <!-- Agrega más enlaces aquí -->
</nav>
```

## 📊 Estructura de Datos

### Usuario en LocalStorage
```json
{
  "email": "usuario@ejemplo.com",
  "fullName": "Juan Pérez",
  "password": "123456",
  "registeredAt": "2025-11-26T10:30:00.000Z"
}
```

### Perfil en LocalStorage
```json
{
  "usuario@ejemplo.com": {
    "phone": "+57 300 123 4567",
    "institution": "Universidad XYZ",
    "bio": "Docente de matemáticas...",
    "emailNotifications": true,
    "appointmentReminders": true,
    "newsletterSubscription": true,
    "profileVisibility": false,
    "activityTracking": true
  }
}
```

## 🚀 Próximos Pasos

1. **Explora todas las funcionalidades**
   - Navega por todas las páginas
   - Prueba el responsive en diferentes dispositivos
   - Edita tu perfil completo

2. **Personaliza el diseño**
   - Cambia colores en variables CSS
   - Agrega tu propio logo
   - Modifica textos según tu institución

3. **Prepara para despliegue**
   - Lee el archivo `README.md` principal
   - Sigue las instrucciones de GitHub Pages
   - Comparte tu URL con usuarios

## 💡 Tips Útiles

- **Usa el usuario demo** para pruebas rápidas
- **Abre la consola** (F12) para ver logs de depuración
- **Prueba en modo incógnito** para simular un usuario nuevo
- **Usa DevTools responsive** para probar en diferentes pantallas
- **Limpia LocalStorage** si quieres empezar de cero:
  ```javascript
  localStorage.clear()
  ```

---

**¿Necesitas ayuda?** Consulta el `README.md` principal o revisa la consola del navegador para mensajes de error.
