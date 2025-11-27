# 🚀 Guía de Despliegue en GitHub Pages

## 📋 Pre-requisitos

- Cuenta de GitHub (https://github.com)
- Git instalado en tu computadora
- Todos los archivos del proyecto listos

---

## 🔧 Paso 1: Instalar Git (si no lo tienes)

1. Descarga Git desde: https://git-scm.com/download/win
2. Ejecuta el instalador con opciones por defecto
3. Verifica instalación abriendo PowerShell y ejecutando:
   ```powershell
   git --version
   ```

---

## 📦 Paso 2: Crear Repositorio en GitHub

### Opción A: Desde GitHub Web

1. Ve a https://github.com
2. Inicia sesión con tu cuenta
3. Haz clic en el botón **"+"** (arriba derecha) → **"New repository"**
4. Configura:
   - **Repository name**: `teach-mental` (o el nombre que prefieras)
   - **Description**: "Plataforma de bienestar emocional para docentes"
   - **Visibility**: ✅ Public (para usar GitHub Pages gratis)
   - ❌ NO marques "Initialize with README"
5. Haz clic en **"Create repository"**

---

## 💻 Paso 3: Preparar el Proyecto Local

### 3.1. Abrir PowerShell en la carpeta del proyecto

```powershell
cd C:\Users\jeanp\Desktop\Joan
```

### 3.2. Inicializar Git

```powershell
git init
```

### 3.3. Configurar Git (primera vez solamente)

```powershell
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
```

### 3.4. Crear archivo .gitignore

Ya está creado, pero verifica que contenga:
```
node_modules/
.DS_Store
*.log
.env
```

### 3.5. Agregar todos los archivos

```powershell
git add .
```

### 3.6. Hacer el primer commit

```powershell
git commit -m "Initial commit - Teach Mental Platform"
```

---

## 🔗 Paso 4: Conectar con GitHub

Reemplaza `TU_USUARIO` y `teach-mental` con tus datos:

```powershell
git remote add origin https://github.com/TU_USUARIO/teach-mental.git
```

Ejemplo:
```powershell
git remote add origin https://github.com/jeanp/teach-mental.git
```

---

## ⬆️ Paso 5: Subir el Proyecto

### 5.1. Renombrar rama a main (si es necesario)

```powershell
git branch -M main
```

### 5.2. Push inicial

```powershell
git push -u origin main
```

**Si te pide credenciales:**
- Usuario: Tu usuario de GitHub
- Contraseña: Usa un **Personal Access Token** (no tu contraseña)

#### Crear Personal Access Token:
1. Ve a GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. Selecciona: `repo` (todos los permisos de repositorio)
5. Copia el token generado (guárdalo, no se muestra de nuevo)

---

## 🌐 Paso 6: Activar GitHub Pages

### 6.1. En GitHub Web

1. Ve a tu repositorio: `https://github.com/TU_USUARIO/teach-mental`
2. Haz clic en **"Settings"** (arriba)
3. En el menú lateral, busca **"Pages"**
4. En **"Source"**, selecciona:
   - Branch: `main`
   - Folder: `/ (root)`
5. Haz clic en **"Save"**

### 6.2. Esperar el despliegue

- GitHub procesará tu sitio (toma 1-3 minutos)
- Verás un mensaje: **"Your site is ready to be published at..."**
- Cuando esté listo: **"Your site is published at..."**

### 6.3. Tu URL será:

```
https://TU_USUARIO.github.io/teach-mental/
```

---

## ✅ Paso 7: Verificar el Despliegue

1. Abre la URL de tu sitio
2. Verifica que todo funcione:
   - ✅ Logo y estilos cargan correctamente
   - ✅ Navegación funciona
   - ✅ Login/Registro funcionan
   - ✅ Chat de IA funciona
   - ✅ Sistema de citas funciona
   - ✅ Todas las imágenes cargan

---

## 🔄 Actualizaciones Futuras

Cuando hagas cambios al proyecto:

```powershell
# 1. Agregar cambios
git add .

# 2. Hacer commit
git commit -m "Descripción de los cambios"

# 3. Subir a GitHub
git push origin main

# El sitio se actualizará automáticamente en 1-3 minutos
```

---

## 🐛 Solución de Problemas

### Problema: 404 Page Not Found

**Causa**: GitHub Pages busca `index.html` en la raíz

**Solución**: Verifica que `index.html` esté en la raíz del proyecto (no en subcarpeta)

```
Joan/
├── index.html          ✅ CORRECTO
├── css/
├── js/
└── pages/

Joan/
└── src/
    └── index.html      ❌ INCORRECTO
```

### Problema: Estilos no cargan

**Causa**: Rutas absolutas en lugar de relativas

**Solución**: Todas las rutas ya están configuradas como relativas:
```html
✅ <link rel="stylesheet" href="css/styles.css">
✅ <script src="js/app.js"></script>
✅ <img src="LOGO.jpeg">

❌ <link rel="stylesheet" href="/css/styles.css">
❌ <script src="/js/app.js"></script>
```

### Problema: "Permission denied" al hacer push

**Solución**: Usa Personal Access Token en lugar de contraseña

### Problema: Git no reconocido

**Solución**: 
1. Instala Git: https://git-scm.com/download/win
2. Reinicia PowerShell después de instalar

---

## 📱 Configuración Adicional (Opcional)

### Dominio Personalizado

Si tienes un dominio propio:

1. En GitHub → Settings → Pages
2. En "Custom domain", escribe: `tudominio.com`
3. En tu proveedor de dominio, configura DNS:
   ```
   Type: CNAME
   Name: www
   Value: TU_USUARIO.github.io
   ```

### HTTPS

- GitHub Pages incluye HTTPS automáticamente
- Marca "Enforce HTTPS" en Settings → Pages

---

## 📊 Verificar Estado del Sitio

### Ver Actions (builds)

1. En tu repositorio, ve a la pestaña **"Actions"**
2. Verás el historial de deployments
3. Verde ✅ = Exitoso
4. Rojo ❌ = Error (haz clic para ver detalles)

### Ver tráfico

1. Settings → Pages
2. Verás estadísticas de visitas

---

## 🎯 Comandos Rápidos de Referencia

```powershell
# Ver estado
git status

# Ver historial
git log --oneline

# Ver remoto configurado
git remote -v

# Ver rama actual
git branch

# Descargar cambios (si trabajas en equipo)
git pull origin main

# Ver diferencias antes de commit
git diff
```

---

## 📧 Compartir tu Proyecto

Una vez desplegado, comparte:

```
🌐 Sitio web: https://TU_USUARIO.github.io/teach-mental/
💻 Código fuente: https://github.com/TU_USUARIO/teach-mental

🔐 Credenciales de demo:
Email: demo@teachmental.com
Contraseña: demo123
```

---

## 🎉 ¡Listo!

Tu plataforma Teach Mental está ahora:
- ✅ En la nube (GitHub)
- ✅ Accesible desde cualquier lugar
- ✅ Con URL pública
- ✅ Actualización automática al hacer push

**¡Felicidades! Has desplegado tu primer proyecto en GitHub Pages** 🚀

---

## 📞 Soporte

Si tienes problemas:
1. Revisa la pestaña "Actions" en GitHub para errores
2. Verifica la consola del navegador (F12)
3. Consulta: https://docs.github.com/pages

---

**Última actualización**: Noviembre 26, 2025
