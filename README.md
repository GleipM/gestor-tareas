# Gestor de Tareas — CRUD Full-Stack

Aplicación web tipo **CRUD** para la gestión de tareas, construida con un frontend en **React + Material UI** y un backend de **API REST en Laravel** sobre **MySQL**.

---

## Descripción

Este proyecto permite administrar una lista de tareas personales o de equipo. Cada tarea cuenta con título, descripción, prioridad, estado y fecha límite, y soporta las cuatro operaciones clásicas de un CRUD: crear, leer, actualizar y eliminar. La interfaz incluye filtros por estado y prioridad, búsqueda por texto, ordenamientos múltiples, indicador de tareas vencidas y avance rápido del estado de cada tarea.

La arquitectura está desacoplada en dos servicios independientes:

- `frontend/` — SPA en React que consume la API
- `backend/` — API REST en Laravel respaldada por MySQL

---

## Tecnologías utilizadas

### Frontend
- **React 18** (con Vite como bundler)
- **Material UI (MUI) 6** — sistema de componentes
- **MUI X Date Pickers** + **dayjs** — selector de fecha límite
- **Fetch API** — comunicación HTTP con el backend
- **JavaScript (ES2022)**

### Backend
- **PHP 8.2**
- **Laravel 11** — framework web
- **Eloquent ORM** — acceso a datos
- **MySQL 8** — base de datos relacional
- **Form Requests + API Resources** — validación y serialización
- **PHPUnit** — pruebas de integración

### Herramientas
- **Composer** — gestión de dependencias PHP
- **npm** — gestión de dependencias JS
- **Git / GitHub** — control de versiones

---

## Funcionalidades

- Registrar nuevas tareas mediante formulario validado.
- Consultar la lista de tareas con búsqueda, filtros (estado, prioridad) y ordenamientos (recientes, antiguas, prioridad, fecha límite).
- Editar cualquier campo de una tarea existente.
- Eliminar tareas con confirmación previa.
- Avance rápido del estado: `pendiente → en progreso → completada → pendiente`.
- Indicador visual de tareas vencidas (fecha límite pasada y aún no completada).
- Resumen estadístico (totales, pendientes, en progreso, completadas, vencidas).
- Validaciones en frontend y backend.
- Diseño dark profesional, responsivo (móvil, tablet, desktop).
- Notificaciones toast tras cada operación.

### Modelo de datos — entidad `Tarea` (5 campos + timestamps)

| Campo          | Tipo                                 | Descripción                          |
|----------------|--------------------------------------|--------------------------------------|
| `id`           | bigint                               | Identificador autoincremental        |
| `titulo`       | string(150) — requerido              | Título de la tarea                   |
| `descripcion`  | text — opcional                      | Descripción extendida                |
| `prioridad`    | enum: `baja`, `media`, `alta`        | Nivel de prioridad                   |
| `estado`       | enum: `pendiente`, `en_progreso`, `completada` | Estado actual              |
| `fecha_limite` | datetime — opcional                  | Fecha objetivo de finalización       |
| `created_at`   | datetime                             | Marca de creación                    |
| `updated_at`   | datetime                             | Marca de última modificación         |

### Endpoints REST

| Método | Ruta                | Descripción                |
|--------|---------------------|----------------------------|
| GET    | `/api/health`       | Health check               |
| GET    | `/api/tareas`       | Listar todas las tareas    |
| POST   | `/api/tareas`       | Crear una nueva tarea      |
| GET    | `/api/tareas/{id}`  | Obtener una tarea          |
| PUT    | `/api/tareas/{id}`  | Actualizar una tarea       |
| DELETE | `/api/tareas/{id}`  | Eliminar una tarea         |

---

## Instrucciones para ejecutar el proyecto

### Requisitos previos
- **PHP 8.2** o superior
- **Composer 2**
- **MySQL 8**
- **Node.js 18** o superior + **npm**
- **Git**

### 1. Clonar el repositorio

```bash
git clone https://github.com/<tu-usuario>/gestor-tareas.git
cd gestor-tareas
```

### 2. Configurar el backend (Laravel + MySQL)

> **Nota:** los archivos custom (modelo, controlador, migración, rutas, etc.) están versionados en `backend/`. Para tener el esqueleto completo de Laravel (config, providers, storage, etc.) hay dos opciones — **A** es la recomendada en limpio, **B** sirve si ya tenés todo el proyecto en GitHub.

**Opción A — Esqueleto limpio + archivos custom (recomendada para la primera vez):**

```bash
# Desde la raíz del repo, hacer un backup temporal de los archivos custom
mv backend backend-custom

# Crear un proyecto Laravel 11 nuevo en backend/
composer create-project laravel/laravel:^11.0 backend
cd backend

# Sobrescribir con los archivos custom
cp -R ../backend-custom/. .
rm -rf ../backend-custom
```

**Opción B — `composer install` directo** (asume que el repo ya incluye todos los archivos de Laravel):

```bash
cd backend
composer install
```

A partir de aquí, los pasos son los mismos para ambas opciones:

```bash
# Configurar variables de entorno
cp .env.example .env
php artisan key:generate
```

Crear la base de datos en MySQL:

```sql
CREATE DATABASE gestor_tareas CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Editar `backend/.env` con tus credenciales:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=gestor_tareas
DB_USERNAME=root
DB_PASSWORD=tu_password
FRONTEND_URL=http://localhost:5173
```

Ejecutar las migraciones (y opcionalmente el seeder con tareas de ejemplo):

```bash
php artisan migrate --seed
```

Levantar el servidor de desarrollo:

```bash
php artisan serve
# API disponible en http://localhost:8000
# Endpoint de prueba: http://localhost:8000/api/health
```

### 3. Configurar el frontend (React + MUI)

En otra terminal:

```bash
cd frontend

# Instalar dependencias
npm install

# Configurar URL del backend (opcional; el default ya apunta a localhost:8000)
cp .env.example .env

# Levantar Vite
npm run dev
# App disponible en http://localhost:5173
```

### 4. Probar el sistema

Abrí `http://localhost:5173` en el navegador. La SPA va a cargar las tareas desde la API Laravel automáticamente.

### 5. (Opcional) Ejecutar pruebas del backend

```bash
cd backend
php artisan test
```

---

## Estructura del repositorio

```
gestor-tareas/
├── backend/                  # API REST Laravel
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/TareaController.php
│   │   │   ├── Requests/StoreTareaRequest.php
│   │   │   ├── Requests/UpdateTareaRequest.php
│   │   │   └── Resources/TareaResource.php
│   │   └── Models/Tarea.php
│   ├── database/
│   │   ├── migrations/2024_01_01_000000_create_tareas_table.php
│   │   ├── factories/TareaFactory.php
│   │   └── seeders/TareaSeeder.php
│   ├── routes/api.php
│   ├── config/cors.php
│   └── tests/Feature/TareaApiTest.php
│
├── frontend/                 # SPA React + MUI
│   ├── src/
│   │   ├── api/client.js
│   │   ├── components/
│   │   │   ├── FilterBar.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskList.jsx
│   │   ├── hooks/useTasks.js
│   │   ├── App.jsx
│   │   ├── theme.js
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── capturas/             # Capturas de pantalla (evidencias)
│
└── README.md
```
