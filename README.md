# 📝 Task Management API

Una API RESTful robusta, moderna y segura para la gestión de tareas, construida con los mejores estándares y prácticas de desarrollo en Node.js.

![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

## ✨ Características Principales

* **Arquitectura Limpia (Clean Architecture):** Separación clara entre Controladores, Servicios, Modelos y Rutas.
* **Express 5:** Manejo nativo de promesas asíncronas (`async/await`) sin necesidad de bloques `try/catch` manuales.
* **Tipado Estricto:** Desarrollado al 100% en TypeScript para asegurar la integridad de los datos en tiempo de compilación.
* **Validación en Runtime:** Integración de **Zod** para validar schemas y cuerpos de las peticiones HTTP de forma segura.
* **Supabase & PostgreSQL:** Base de datos relacional potente alojada en la nube, protegida por políticas de RLS (Row Level Security).
* **Autenticación JWT Integrada:** Gestión de usuarios, registro y login nativo a través de Supabase Auth.
* **Seguridad y Rendimiento:** Implementación de CORS, Helmet y Rate Limiting para evitar ataques y abusos a la API.
* **Testing Automatizado:** Pruebas de integración usando **Jest** y **Supertest**.
* **Lista para Producción:** Configuración completa con un entorno Docker Multistage, optimizado y liviano.

---

## 🚀 Requisitos Previos

Asegúrate de tener instalado:
- [Node.js](https://nodejs.org/es) (versión 18 o superior, se recomienda 20+)
- [Git](https://git-scm.com/)
- Una cuenta gratuita en [Supabase](https://supabase.com/)

---

## 🛠️ Configuración e Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/TU_USUARIO/api-tasks.git
   cd api-tasks
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar las variables de entorno:**
   * Crea un archivo `.env` en la raíz del proyecto tomando como base el archivo `.env.example`.
   * En tu proyecto de Supabase, ve a **Project Settings > API** y copia los valores correspondientes:
   
   ```env
   NODE_ENV=development
   PORT=3000
   SUPABASE_URL=tu_url_aqui
   SUPABASE_ANON_KEY=tu_clave_anon_aqui
   SUPABASE_SERVICE_KEY=tu_clave_service_aqui
   ALLOWED_ORIGINS=http://localhost:3000
   ```

4. **Configurar la base de datos en Supabase:**
   Ejecuta el script SQL incluido en el proyecto dentro del **SQL Editor** de tu panel de Supabase. El script creará la tabla `tasks`, habilitará el RLS (Row Level Security) y generará los triggers para actualizar las fechas automáticamente.

---

## 💻 Uso en Desarrollo

Para levantar el servidor en modo desarrollo con recarga automática (*hot-reload*):

```bash
npm run dev
```

El servidor estará corriendo en: `http://localhost:3000`

---

## 📖 Endpoints de la API

La URL base para todas las rutas es: `/api/v1`

### Autenticación (`/auth`)
| Método | Endpoint | Descripción | Requiere Auth |
|---|---|---|---|
| POST | `/auth/register` | Crea un usuario nuevo | No |
| POST | `/auth/login` | Inicia sesión y retorna token JWT | No |

### Tareas (`/tasks`)
| Método | Endpoint | Descripción | Requiere Auth |
|---|---|---|---|
| GET | `/tasks` | Lista todas las tareas del usuario logueado | Sí |
| GET | `/tasks/:id` | Obtiene el detalle de una tarea específica | Sí |
| POST | `/tasks` | Crea una nueva tarea | Sí |
| PATCH | `/tasks/:id` | Actualiza el estado o info de una tarea | Sí |
| DELETE | `/tasks/:id` | Elimina una tarea | Sí |

*Nota: Para acceder a los endpoints protegidos, debes enviar el header: `Authorization: Bearer <TU_TOKEN>`*

---

## 🧪 Testing

El proyecto incluye pruebas de integración construidas con **Jest** y **Supertest**. Las pruebas usan *mocks* de Supabase para evitar operaciones reales en la base de datos durante el flujo de integración continua.

Para ejecutar la suite de pruebas:
```bash
npm run test
```

---

## 🚢 Despliegue (Producción)

El proyecto incluye un `Dockerfile` configurado como **multistage** para optimizar el tamaño de la imagen final descartando dependencias de desarrollo.

**Construcción local de la imagen:**
```bash
docker build -t api-tasks .
```

**Ejecución del contenedor:**
```bash
docker run -p 3000:3000 --env-file .env api-tasks
```

También es directamente compatible para realizar el despliegue hacia plataformas como **Railway** o **Render**.

---

Hecho con ❤️ para la comunidad de desarrollo web.
