# 🚀 Guía de Deployment - Código Secreto

Esta guía te ayudará a deployar el proyecto en Render (backend) y Vercel (frontend).

## 📋 Tabla de Contenidos

- [Requisitos Previos](#requisitos-previos)
- [Deployment del Backend en Render](#deployment-del-backend-en-render)
- [Deployment del Frontend en Vercel](#deployment-del-frontend-en-vercel)
- [Configuración Post-Deployment](#configuración-post-deployment)
- [Verificación](#verificación)
- [Troubleshooting](#troubleshooting)

## 🔧 Requisitos Previos

- Cuenta en [Render](https://render.com) (gratis)
- Cuenta en [Vercel](https://vercel.com) (gratis)
- Repositorio Git (GitHub, GitLab, o Bitbucket)
- Código del proyecto pusheado al repositorio

## 🖥️ Deployment del Backend en Render

### Opción 1: Usando render.yaml (Recomendado)

1. **Pushear el código a tu repositorio**
   ```bash
   git add .
   git commit -m "Add deployment configuration"
   git push origin main
   ```

2. **Crear nuevo servicio en Render**
   - Ve a [Render Dashboard](https://dashboard.render.com)
   - Click en "New +" → "Blueprint"
   - Conecta tu repositorio
   - Render detectará automáticamente `backend/render.yaml`
   - Click en "Apply"

3. **Configurar variables de entorno**
   
   Render leerá las variables de `render.yaml`, pero debes configurar manualmente:
   
   - `CORS_ORIGIN`: URL de tu frontend en Vercel (ej: `https://tu-app.vercel.app`)
   
   Para configurar:
   - Ve a tu servicio en Render Dashboard
   - Click en "Environment"
   - Agrega/edita las variables necesarias

### Opción 2: Configuración Manual

1. **Crear nuevo Web Service**
   - Ve a [Render Dashboard](https://dashboard.render.com)
   - Click en "New +" → "Web Service"
   - Conecta tu repositorio
   - Selecciona la rama `main`

2. **Configurar el servicio**
   ```
   Name: codigo-secreto-backend
   Region: Oregon (o tu preferencia)
   Branch: main
   Root Directory: backend
   Runtime: Node
   Build Command: npm install && npm run build
   Start Command: npm start
   Plan: Free
   ```

3. **Agregar variables de entorno**
   
   En la sección "Environment Variables":
   ```
   NODE_ENV=production
   PORT=10000
   CORS_ORIGIN=https://tu-app.vercel.app
   MAX_ROOMS=100
   MAX_PLAYERS_PER_ROOM=20
   ROOM_CODE_LENGTH=6
   DEFAULT_TURN_TIME_SECONDS=90
   DEFAULT_FIRST_TURN_TIME_SECONDS=120
   MIN_PLAYERS_TO_START=4
   ```

4. **Configurar Health Check**
   ```
   Health Check Path: /health
   ```

5. **Deploy**
   - Click en "Create Web Service"
   - Render comenzará el deployment automáticamente

### Obtener la URL del Backend

Una vez deployado, Render te dará una URL como:
```
https://codigo-secreto-backend.onrender.com
```

**Guarda esta URL**, la necesitarás para configurar el frontend.

## 🌐 Deployment del Frontend en Vercel

### Opción 1: Usando Vercel CLI (Recomendado)

1. **Instalar Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login en Vercel**
   ```bash
   vercel login
   ```

3. **Deploy desde la carpeta frontend**
   ```bash
   cd frontend
   vercel
   ```

4. **Seguir las instrucciones**
   ```
   ? Set up and deploy "~/codigo-secreto/frontend"? [Y/n] y
   ? Which scope do you want to deploy to? [Tu cuenta]
   ? Link to existing project? [y/N] n
   ? What's your project's name? codigo-secreto
   ? In which directory is your code located? ./
   ```

5. **Configurar variables de entorno**
   ```bash
   vercel env add VITE_API_URL
   # Ingresa: https://tu-backend.onrender.com
   
   vercel env add VITE_SOCKET_URL
   # Ingresa: https://tu-backend.onrender.com
   ```

6. **Deploy a producción**
   ```bash
   vercel --prod
   ```

### Opción 2: Usando Vercel Dashboard

1. **Importar proyecto**
   - Ve a [Vercel Dashboard](https://vercel.com/dashboard)
   - Click en "Add New..." → "Project"
   - Importa tu repositorio Git
   - Selecciona la carpeta `frontend` como Root Directory

2. **Configurar el proyecto**
   ```
   Framework Preset: Vite
   Root Directory: frontend
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```

3. **Agregar variables de entorno**
   
   En "Environment Variables":
   ```
   VITE_API_URL=https://tu-backend.onrender.com
   VITE_SOCKET_URL=https://tu-backend.onrender.com
   ```
   
   Asegúrate de marcar las tres opciones:
   - ✅ Production
   - ✅ Preview
   - ✅ Development

4. **Deploy**
   - Click en "Deploy"
   - Vercel comenzará el build y deployment

### Obtener la URL del Frontend

Vercel te dará una URL como:
```
https://codigo-secreto.vercel.app
```

## 🔄 Configuración Post-Deployment

### 1. Actualizar CORS en el Backend

Ahora que tienes la URL del frontend, actualiza la variable de entorno en Render:

1. Ve a tu servicio en Render Dashboard
2. Click en "Environment"
3. Edita `CORS_ORIGIN` con la URL de Vercel:
   ```
   CORS_ORIGIN=https://codigo-secreto.vercel.app
   ```
4. Guarda los cambios
5. Render redesplegará automáticamente

### 2. Verificar Variables de Entorno

**Backend (Render):**
```
✅ NODE_ENV=production
✅ PORT=10000
✅ CORS_ORIGIN=https://codigo-secreto.vercel.app
✅ MAX_ROOMS=100
✅ MAX_PLAYERS_PER_ROOM=20
✅ ROOM_CODE_LENGTH=6
✅ DEFAULT_TURN_TIME_SECONDS=90
✅ DEFAULT_FIRST_TURN_TIME_SECONDS=120
✅ MIN_PLAYERS_TO_START=4
```

**Frontend (Vercel):**
```
✅ VITE_API_URL=https://codigo-secreto-backend.onrender.com
✅ VITE_SOCKET_URL=https://codigo-secreto-backend.onrender.com
```

### 3. Configurar Dominio Personalizado (Opcional)

#### En Vercel:
1. Ve a tu proyecto → Settings → Domains
2. Agrega tu dominio personalizado
3. Configura los DNS según las instrucciones

#### En Render:
1. Ve a tu servicio → Settings → Custom Domain
2. Agrega tu dominio
3. Configura los DNS según las instrucciones

## ✅ Verificación

### 1. Verificar Backend

Abre en tu navegador:
```
https://tu-backend.onrender.com/health
```

Deberías ver:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.45,
  "environment": "production",
  "stats": {
    "rooms": {...},
    "words": {...}
  }
}
```

### 2. Verificar Frontend

Abre en tu navegador:
```
https://tu-app.vercel.app
```

Deberías ver la aplicación funcionando correctamente.

### 3. Verificar Socket.io

1. Abre la aplicación en el navegador
2. Abre las DevTools (F12)
3. Ve a la pestaña "Network" → "WS" (WebSocket)
4. Deberías ver una conexión activa a Socket.io

### 4. Probar Funcionalidad

1. Crea una sala
2. Únete desde otra pestaña/navegador
3. Inicia un juego
4. Verifica que todo funcione en tiempo real

## 🐛 Troubleshooting

### Backend no inicia en Render

**Problema:** Build falla o servicio no inicia

**Soluciones:**
1. Verifica los logs en Render Dashboard
2. Asegúrate de que `backend/package.json` tenga el script `build`:
   ```json
   "scripts": {
     "build": "tsc",
     "start": "node dist/index.js"
   }
   ```
3. Verifica que todas las dependencias estén en `dependencies` (no en `devDependencies`)

### Frontend no se conecta al Backend

**Problema:** Error de CORS o Socket.io no conecta

**Soluciones:**
1. Verifica que `CORS_ORIGIN` en Render tenga la URL correcta de Vercel
2. Verifica que `VITE_API_URL` y `VITE_SOCKET_URL` en Vercel apunten al backend correcto
3. Asegúrate de que ambas URLs usen HTTPS (no HTTP)
4. Verifica en DevTools → Console si hay errores de CORS

### Render Free Tier se duerme

**Problema:** El backend tarda en responder después de inactividad

**Solución:**
- Render Free Tier duerme después de 15 minutos de inactividad
- Primera petición después de dormir tarda ~30 segundos
- Considera upgrade a plan Starter ($7/mes) para evitar esto
- O usa un servicio de "keep-alive" como [UptimeRobot](https://uptimerobot.com)

### Variables de entorno no se aplican

**Problema:** Cambios en variables no se reflejan

**Soluciones:**
1. **Render:** Después de cambiar variables, el servicio se redesplega automáticamente
2. **Vercel:** Después de cambiar variables, debes redesplegar:
   ```bash
   vercel --prod
   ```
   O desde el dashboard: Deployments → ... → Redeploy

### Build falla en Vercel

**Problema:** Error durante el build del frontend

**Soluciones:**
1. Verifica los logs de build en Vercel
2. Asegúrate de que `frontend/package.json` tenga:
   ```json
   "scripts": {
     "build": "tsc && vite build"
   }
   ```
3. Verifica que todas las dependencias estén instaladas
4. Prueba el build localmente:
   ```bash
   cd frontend
   npm run build
   ```

## 📊 Monitoreo

### Logs en Render
- Ve a tu servicio → Logs
- Puedes ver logs en tiempo real
- Útil para debugging

### Logs en Vercel
- Ve a tu proyecto → Deployments → [deployment] → Build Logs
- Para logs de runtime, usa Vercel Analytics (plan Pro)

### Métricas

**Render:**
- CPU, Memory, Network en el dashboard
- Free tier: métricas básicas

**Vercel:**
- Analytics disponible en todos los planes
- Muestra visitas, performance, etc.

## 🔄 Actualizaciones

### Deployment Automático

Ambas plataformas soportan deployment automático:

1. **Push a Git:**
   ```bash
   git add .
   git commit -m "Update feature"
   git push origin main
   ```

2. **Render y Vercel detectan el push y redesplegan automáticamente**

### Deployment Manual

**Render:**
- Dashboard → Manual Deploy → Deploy latest commit

**Vercel:**
```bash
cd frontend
vercel --prod
```

## 💰 Costos

### Render Free Tier
- ✅ 750 horas/mes gratis
- ✅ Suficiente para 1 servicio 24/7
- ⚠️ Se duerme después de 15 min de inactividad
- ⚠️ 100 GB bandwidth/mes

### Vercel Free Tier (Hobby)
- ✅ Deployments ilimitados
- ✅ 100 GB bandwidth/mes
- ✅ Serverless Functions
- ✅ Sin límite de proyectos

### Recomendación
Para uso personal/demo, los planes gratuitos son suficientes.

## 🎉 ¡Listo!

Tu aplicación Código Secreto ahora está deployada y lista para usar en producción.

**URLs de ejemplo:**
- Frontend: https://codigo-secreto.vercel.app
- Backend: https://codigo-secreto-backend.onrender.com
- Health Check: https://codigo-secreto-backend.onrender.com/health

---

**¿Problemas?** Revisa la sección de [Troubleshooting](#troubleshooting) o abre un issue en GitHub.