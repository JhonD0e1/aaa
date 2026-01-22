# FR Express - Web de Mudanzas

Sitio web para FR Express, servicio de mudanzas y logística en Alicante.

## 🚀 Despliegue en Vercel

Este proyecto está configurado para desplegarse fácilmente en Vercel.

### ⚡ Opción RÁPIDA: Subir archivos directamente (Sin Git)

1. **Ve a Vercel:**
   - Abre [vercel.com](https://vercel.com)
   - Inicia sesión con tu cuenta
   - Haz clic en "Add New..." → "Project"

2. **Sube los archivos:**
   - Haz clic en "Browse" o arrastra la carpeta completa del proyecto
   - O usa "Import Git Repository" si ya está en GitHub

3. **Configuración automática:**
   - Vercel detectará automáticamente que es Next.js
   - No necesitas cambiar nada
   - Haz clic en "Deploy"

4. **¡Listo!** Tu web estará online en segundos

### Opción 1: Despliegue desde GitHub (Recomendado)

1. **Sube tu código a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin TU_REPOSITORIO_GITHUB
   git push -u origin main
   ```

2. **Conecta con Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Inicia sesión con tu cuenta de GitHub
   - Haz clic en "New Project"
   - Importa tu repositorio
   - Vercel detectará automáticamente que es un proyecto Next.js
   - Haz clic en "Deploy"

### Opción 2: Despliegue desde CLI

1. **Instala Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Despliega:**
   ```bash
   vercel
   ```

3. **Para producción:**
   ```bash
   vercel --prod
   ```

## 📦 Instalación Local

1. **Instala las dependencias:**
   ```bash
   npm install
   ```

2. **Ejecuta el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abre tu navegador:**
   ```
   http://localhost:3000
   ```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## 📝 Notas

- El proyecto usa Next.js 14 con App Router
- Tailwind CSS está configurado vía CDN (como en el HTML original)
- Iconify está configurado para los iconos
- Todos los estilos y contenido se mantienen exactamente igual al HTML original

## ✅ Listo para Producción

El proyecto está completamente configurado y listo para desplegarse en Vercel sin cambios adicionales.
