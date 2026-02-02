# ChatBot MC Neumáticos - Asistente Interactivo

Un asistente interactivo moderno con autenticación de usuarios, panel administrativo protegido y funcionalidad de voz, construido completamente con HTML, CSS y JavaScript vanilla.

## 📋 Características

### ✨ Características Principales

- **Autenticación de Usuarios**: Sistema de login y registro con validación
- **Panel Administrativo Protegido**: Acceso con contraseña (MCneumaticos2026)
- **Asistente Interactivo**: Proporción de información por categorías con menú intuitivo
- **Funcionalidad de Voz**: Web Speech API para síntesis de voz
- **Almacenamiento Local**: Todos los datos en localStorage (sin servidor necesario)
- **Historial de Consultas**: Guarda todas las consultas del usuario para compartir por WhatsApp
- **Diseño Responsive**: Funciona perfectamente en dispositivos móviles, tablets y desktop
- **Integración WhatsApp**: Compartir historial de consultas por WhatsApp

### 🎨 Diseño

- **Gradientes Animados**: Fondos atractivos con animaciones suaves
- **Animaciones CSS**: Transiciones elegantes en todos los elementos
- **Tema Moderno**: Paleta azul-naranja con diseño limpio
- **Íconos FontAwesome**: Interfaz visual intuitiva
- **Tipografía Google Fonts**: Poppins y Inter
- **Mobile-First**: Optimizado para todos los tamaños de pantalla

## 🚀 Inicio Rápido

### Requisitos
- Navegador web moderno (Chrome, Firefox, Edge, Safari)
- VS Code con extensión Live Server

### Instalación

1. **Clonar o descargar** la carpeta del proyecto

2. **Abrir en VS Code**
   ```bash
   code "chaboot final final"
   ```

3. **Activar Live Server**
   - Click derecho en `index.html`
   - Seleccionar "Open with Live Server"
   - Se abrirá en `http://127.0.0.1:5500`

4. **¡Listo!** El asistente está funcionando

## 📱 Uso del Aplicativo

### 1. Pantalla de Inicio (index.html)

#### Login
- Ingresar usuario y contraseña registrados
- Los datos se validan contra la lista de usuarios
- Botón de visibilidad de contraseña

#### Registro
- Nombre completo
- Nombre de usuario único
- Contraseña (mínimo 6 caracteres)
- Los nuevos usuarios se guardan en localStorage

### 2. Panel Administrativo (admin.html)

**Acceso con contraseña:**
- Usuario: Cualquiera (no se valida)
- Contraseña: `MCneumaticos2026`

**Nota**: El panel está protegido por contraseña. Puedes acceder desde el enlace "Acceso de Administrador" en la pantalla de inicio.

#### Funciones Disponibles:

**Agregar Pregunta** (Información por Categoría)
- Seleccionar categoría (Productos, Servicios, Horario, Ubicación, Contacto, Garantía)
- Ingresar pregunta/tema
- Agregar opciones de respuesta (mínimo 4) - estas son opciones relacionadas al tema
- Indicar respuesta correcta
- Guardar

**Gestionar Preguntas**
- Visualizar todas las preguntas
- Buscar por texto
- Filtrar por categoría
- Eliminar preguntas

**Categorías**
- Ver todas las categorías disponibles
- Contar preguntas/temas por categoría

**Estadísticas**
- Total de preguntas/temas
- Total de usuarios registrados
- Total de conversaciones
- Desglose de preguntas por categoría

### 3. Asistente Interactivo (chat.html)

#### Flujo del Asistente:

1. **Bienvenida**: Mensaje automático de bienvenida
2. **Menú Principal**: Usuario elige categoría de interés (Productos, Servicios, Horario, etc.)
3. **Información**: El asistente proporciona información sobre la categoría seleccionada
4. **Volver al Menú**: Botón para regresar al menú principal y consultar otros temas
5. **Finalizar**: Botón para finalizar y enviar el historial por WhatsApp

#### Flujo de Ejemplo:
```
Usuario: ¿Hola?
Bot: ¡Hola! Bienvenido a MC Neumáticos. ¿Qué necesitas saber?
[Botones: Productos, Servicios, Horario, Ubicación, Contacto, Garantía]

Usuario: [Toca "Horario"]
Bot: Nuestro horario de atención es: Lunes a Viernes de 8:00 a 18:00...
[Botones: Volver al Menú Principal, Finalizar y Enviar por WhatsApp]

Usuario: [Toca "Volver al Menú Principal"]
Bot: Excelente. ¿Hay algo más en lo que pueda ayudarte?
[Botones: Productos, Servicios, Horario, Ubicación, Contacto, Garantía]

Usuario: [Toca "Productos"]
Bot: Contamos con una amplia variedad de neumáticos...
[Botones: Volver al Menú Principal, Finalizar y Enviar por WhatsApp]

Usuario: [Toca "Finalizar y Enviar por WhatsApp"]
[Se abre WhatsApp con el historial de consultas]
```

#### Funcionalidades del Chat:

- **Voz**: Botón para activar/desactivar síntesis de voz
  - El asistente leerá en voz alta
  - Compatible con Chrome y Edge
- **Historial**: Se guardan todas las consultas del usuario
- **Responsive**: Funciona en todos los tamaños de pantalla
- **WhatsApp**: Enviar resumen de todas las consultas realizadas

## 💾 Estructura de Datos

### localStorage

**usuarios** (Array)
```javascript
{
  id: timestamp,
  fullName: "Juan Pérez",
  username: "juanperez",
  password: "password123",
  createdAt: "2025-02-02T10:30:00"
}
```

**preguntas** (Array)
```javascript
{
  id: timestamp,
  categoria: "horario",
  pregunta: "¿Cuál es nuestro horario?",
  opciones: [
    { id: 1, texto: "Lunes a viernes 8-18hs" },
    { id: 2, texto: "Disponible 24/7" },
    ...
  ],
  respuestaCorrecta: 1
}
```

**conversaciones** (Object)
```javascript
{
  "username": [
    {
      id: timestamp,
      fecha: "02/02/2025 10:30",
      conversacion: [...],
      consultasRealizadas: ["Horario", "Productos", ...]
    }
  ]
}
```

**currentUser** (String)
- Usuario actualmente logueado

## 🔑 Credenciales de Prueba

### Acceso al Panel Administrativo
```
Contraseña: MCneumaticos2026
```

**Para usuarios normales**: Regístrate en el formulario de inicio

## 📂 Estructura de Carpetas

```
chaboot final final/
├── index.html              # Login/Registro
├── admin.html              # Panel administrativo
├── chat.html               # Interfaz del asistente
├── style.css               # Estilos completos con animaciones
├── script.js               # Lógica completa de JavaScript
├── README.md               # Este archivo
└── assets/                 # Carpeta para imágenes/iconos (vacía - usar FontAwesome)
```

## 🔧 Personalización

### Cambiar Contraseña de Admin

En `script.js`, buscar:
```javascript
const ADMIN_PASSWORD = 'MCneumaticos2026';
```

### Cambiar Número de WhatsApp

En `script.js`, buscar:
```javascript
const WHATSAPP_NUMBER = '5493765026029';
```

### Cambiar Información de Categorías

En `script.js`, buscar:
```javascript
const categoryInfo = {
    productos: 'Tu información aquí',
    servicios: 'Tu información aquí',
    // ... etc
};
```

### Cambiar Colores

En `style.css`, modificar las variables CSS:
```css
:root {
    --primary-color: #2563eb;      /* Azul */
    --secondary-color: #f97316;    /* Naranja */
    --success-color: #10b981;      /* Verde */
    --error-color: #ef4444;        /* Rojo */
}
```

## ⚙️ Configuración de Live Server

VS Code + Live Server está configurado por defecto para:
- Puerto: 5500
- Servidor: 127.0.0.1
- Auto-refresh en cambios

## 🌐 Compatibilidad

- ✅ Chrome/Chromium (incluye Web Speech API)
- ✅ Firefox (soporte parcial de Web Speech API)
- ✅ Edge (incluye Web Speech API)
- ✅ Safari (limitado, sin Web Speech API)
- ✅ Mobile Browsers (iOS y Android)

## 📋 Web Speech API

La funcionalidad de voz utiliza:
- **SpeechSynthesis**: Para leer en voz alta (Bienvenida, información, confirmaciones)

**Idioma**: Español de España (es-ES)

## 🔐 Seguridad

**Nota Importante**: Esta es una aplicación de demostración/educativa. Para producción:
- Nunca guardes contraseñas en texto plano
- Usa HTTPS y autenticación backend
- Implementa validaciones en servidor
- Sanitiza todas las entradas de usuario
- Usa una base de datos real en lugar de localStorage

## 🐛 Solución de Problemas

### El asistente no abre
- Verifica que estés usando Live Server
- Revisa que `index.html` sea el archivo abierto

### La voz no funciona
- Solo funciona en navegadores basados en Chromium
- Comprueba los permisos del navegador
- Intenta con Chrome si usas otro navegador

### Los datos no se guardan
- localStorage debe estar habilitado
- Revisa la consola de desarrollador (F12)
- Prueba con Ctrl+Shift+Delete para limpiar datos

### Problemas de acceso al panel
- Verifica la contraseña: `MCneumaticos2026`
- Limpia localStorage si es necesario: `localStorage.clear()`

### No aparecen las opciones en el chat
- Recarga la página (F5)
- Verifica que haya preguntas guardadas en el panel admin

## 📝 Notas de Desarrollo

- Todo el código está bien comentado
- Usa ES6+ (Vanilla JavaScript)
- Sin dependencias externas (excepto FontAwesome CDN)
- localStorage como base de datos
- Responsive mobile-first
- Gradientes animados y transiciones suaves

## 🎓 Aprendizaje

Este proyecto incluye ejemplos de:
- ✨ Manejo de formularios HTML5
- 🎨 Animaciones CSS3 avanzadas
- 📱 Responsive Design completo
- 💾 Uso de localStorage
- 🔐 Validación de formularios
- 🎤 Web Speech API
- 📊 Gestión de datos
- 🔀 Flujos conversacionales

## 📄 Licencia

Proyecto de educación/demostración. Libre para usar y modificar.

## 👨‍💻 Autor

Creado como solución interactiva para MC Neumáticos

---

**¡Disfruta usando el Asistente MC Neumáticos! 🚀**
