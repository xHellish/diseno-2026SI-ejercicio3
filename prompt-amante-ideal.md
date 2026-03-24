# API Tradicional — Encuentra Tu Amante Ideal

## Instrucción

Eres un agente de desarrollo. Tu tarea es generar **todos los archivos** de este proyecto, listos para ejecutar localmente. No omitas ningún archivo mencionado en la estructura de carpetas. Genera el código completo, sin placeholders ni comentarios tipo "TODO".

## Objetivo

Construir una aplicación full-stack donde los usuarios puedan **registrar perfiles de posibles amantes** y **consultar candidatos según un interés específico**. El backend y el frontend deben vivir en **carpetas separadas**, comunicándose exclusivamente a través de una API REST.

---

## Restricciones Generales

| Restricción | Detalle |
|---|---|
| **Runtime** | Node.js (v18+) |
| **Framework backend** | Express |
| **Base de datos** | MongoDB local (sin Atlas ni servicios externos) |
| **Frontend** | React 18+ con Client-Side Rendering (Vite como bundler) |
| **Repositorios** | Dos carpetas independientes: `backend/` y `frontend/` |
| **Dependencias externas** | Ninguna; todo corre localmente |
| **Idioma del código** | Español para nombres de dominio (variables, rutas, modelos). Inglés para utilidades genéricas si se prefiere |

---

## Arquitectura del Backend

Seguir estrictamente una **arquitectura en capas**. Cada capa se comunica solo con la capa inmediatamente inferior.

```
Request → Controller → Service → Repository → MongoDB
                ↑              ↑
               DTO           Model
```

### Estructura de carpetas (backend/)

```
backend/
├── src/
│   ├── controllers/
│   │   └── amante.controller.js
│   ├── services/
│   │   └── amante.service.js
│   ├── repositories/
│   │   └── amante.repository.js
│   ├── models/
│   │   └── amante.model.js
│   ├── dtos/
│   │   └── crear-amante.dto.js
│   ├── routes/
│   │   └── amante.routes.js
│   ├── config/
│   │   └── database.js
│   ├── seed/
│   │   └── seed.js
│   └── app.js
├── package.json
└── README.md
```

### Descripción de cada capa

#### 1. Model (`models/amante.model.js`)

Define el schema de Mongoose para la colección `amantes`.

```javascript
// Campos obligatorios:
{
  nombre: { type: String, required: true, trim: true },
  edad:   { type: Number, required: true, min: 18 },
  intereses: { type: [String], required: true, validate: arr => arr.length > 0 }
}
// timestamps: true
```

#### 2. DTO (`dtos/crear-amante.dto.js`)

Clase o función que **valida y sanitiza** los datos de entrada antes de llegar al servicio.

Validaciones requeridas:

- `nombre`: string no vacío, máximo 100 caracteres.
- `edad`: número entero, mínimo 18, máximo 120.
- `intereses`: array de strings, al menos un elemento, cada elemento no vacío y en minúsculas (normalizado).

Si la validación falla, lanzar un error con código HTTP `400` y un mensaje descriptivo en español.

```javascript
// Ejemplo de uso:
const dto = new CrearAmanteDTO(req.body);
// Si los datos son inválidos, lanza un error capturado por el controller
```

#### 3. Repository (`repositories/amante.repository.js`)

Capa de acceso a datos. **Solo esta capa interactúa con Mongoose/MongoDB.**

Métodos requeridos:

```javascript
class AmanteRepository {
  async crear(datosAmante) { /* Crea un documento en MongoDB */ }
  async buscarPorInteres(interes) { /* Encuentra amantes cuyo array de intereses contenga el interés dado */ }
  async obtenerTodos() { /* Devuelve todos los amantes */ }
}
```

#### 4. Service (`services/amante.service.js`)

Contiene la **lógica de negocio**. Recibe DTOs validados y delega la persistencia al repositorio.

Métodos requeridos:

```javascript
class AmanteService {
  async crearAmante(crearAmanteDTO) { /* Llama al repositorio para crear */ }
  async buscarPorInteres(interes) { /* Valida que el interés no sea vacío, llama al repositorio */ }
  async obtenerTodos() { /* Llama al repositorio */ }
}
```

#### 5. Controller (`controllers/amante.controller.js`)

Maneja las peticiones HTTP. Parsea la request, instancia el DTO, invoca el servicio y devuelve la respuesta.

```javascript
// POST /amantes
async crearAmante(req, res) {
  try {
    const dto = new CrearAmanteDTO(req.body);
    const amante = await amanteService.crearAmante(dto);
    return res.status(201).json(amante);
  } catch (error) {
    return res.status(error.statusCode || 500).json({ error: error.message });
  }
}

// GET /amantes?interes=x
async buscarAmantes(req, res) {
  try {
    const { interes } = req.query;
    let amantes;
    if (interes) {
      amantes = await amanteService.buscarPorInteres(interes.toLowerCase());
    } else {
      amantes = await amanteService.obtenerTodos();
    }
    return res.status(200).json(amantes);
  } catch (error) {
    return res.status(error.statusCode || 500).json({ error: error.message });
  }
}
```

#### 6. Routes (`routes/amante.routes.js`)

```javascript
router.post('/amantes', amanteController.crearAmante);
router.get('/amantes', amanteController.buscarAmantes);
```

#### 7. Config (`config/database.js`)

Conexión a MongoDB local:

```javascript
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/amante_ideal';
```

#### 8. Seed (`seed/seed.js`)

Se ejecuta automáticamente al iniciar la aplicación **solo si la colección está vacía**.

Datos mínimos de seed:

```javascript
const seedAmantes = [
  { nombre: "Valentina", edad: 25, intereses: ["lectura", "viajes", "cocina"] },
  { nombre: "Sebastián", edad: 30, intereses: ["deportes", "música", "viajes"] },
  { nombre: "Camila", edad: 22, intereses: ["arte", "fotografía", "lectura"] },
  { nombre: "Andrés", edad: 28, intereses: ["tecnología", "videojuegos", "cocina"] },
  { nombre: "Isabella", edad: 26, intereses: ["yoga", "viajes", "música"] },
];
```

#### 9. App (`app.js`)

Punto de entrada principal. Debe:

1. Crear la app de Express.
2. Configurar `express.json()` y CORS (permitir origen del frontend).
3. Registrar las rutas.
4. Conectar a MongoDB.
5. Ejecutar el seed.
6. Escuchar en el puerto `3000` (o variable de entorno `PORT`).

### Scripts del backend (`package.json`)

```json
{
  "scripts": {
    "dev": "nodemon src/app.js",
    "start": "node src/app.js"
  }
}
```

### Dependencias del backend

```json
{
  "dependencies": {
    "express": "^4.18.0",
    "mongoose": "^7.0.0",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}
```

---

## Arquitectura del Frontend

### Estructura de carpetas (frontend/)

Generar con Vite + React:

```
frontend/
├── src/
│   ├── components/
│   │   ├── FormularioAmante.jsx
│   │   ├── ListaAmantes.jsx
│   │   ├── TarjetaAmante.jsx
│   │   └── BuscadorInteres.jsx
│   ├── services/
│   │   └── amante.service.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

### Descripción de componentes

#### `App.jsx`

Componente raíz. Contiene el layout principal con:

- Un título/encabezado descriptivo.
- El formulario para crear amantes.
- El buscador por interés.
- La lista de resultados.

#### `FormularioAmante.jsx`

Formulario controlado con campos para:

- **Nombre** (input text)
- **Edad** (input number)
- **Intereses** (input text, separados por coma)

Al enviar:

1. Parsea los intereses separándolos por coma y recortando espacios.
2. Llama al servicio para hacer POST a la API.
3. Muestra mensaje de éxito o error.
4. Limpia el formulario tras éxito.

#### `BuscadorInteres.jsx`

- Input para escribir un interés.
- Botón "Buscar".
- Al buscar, llama al servicio para hacer GET con el query param `interes`.
- Pasa los resultados al componente padre (`App`) para renderizar `ListaAmantes`.

#### `ListaAmantes.jsx`

- Recibe un array de amantes como prop.
- Renderiza una `TarjetaAmante` por cada elemento.
- Muestra un mensaje apropiado si no hay resultados.

#### `TarjetaAmante.jsx`

- Muestra: nombre, edad, y lista de intereses (como badges/chips).
- Diseño de tarjeta visualmente atractivo.

### Servicio del frontend (`services/amante.service.js`)

```javascript
const API_URL = 'http://localhost:3000';

export const crearAmante = async (datosAmante) => {
  const response = await fetch(`${API_URL}/amantes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datosAmante),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Error al crear el amante');
  }
  return response.json();
};

export const buscarAmantes = async (interes = '') => {
  const query = interes ? `?interes=${encodeURIComponent(interes)}` : '';
  const response = await fetch(`${API_URL}/amantes${query}`);
  if (!response.ok) throw new Error('Error al buscar amantes');
  return response.json();
};
```

### Scripts del frontend (`package.json`)

```json
{
  "scripts": {
    "dev": "vite",
    "start": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Configuración de Vite (`vite.config.js`)

El frontend debe correr en el puerto `5173` (por defecto de Vite).

---

## Endpoints de la API

| Método | Ruta | Query Params | Body | Respuesta Exitosa | Código |
|---|---|---|---|---|---|
| `POST` | `/amantes` | — | `{ nombre, edad, intereses }` | Objeto del amante creado | `201` |
| `GET` | `/amantes` | `interes` (opcional) | — | Array de amantes | `200` |

### Ejemplos de request/response

**POST /amantes**

```json
// Request Body:
{
  "nombre": "Lucía",
  "edad": 24,
  "intereses": ["música", "lectura", "cine"]
}

// Response (201):
{
  "_id": "...",
  "nombre": "Lucía",
  "edad": 24,
  "intereses": ["música", "lectura", "cine"],
  "createdAt": "...",
  "updatedAt": "..."
}
```

**GET /amantes?interes=lectura**

```json
// Response (200):
[
  {
    "_id": "...",
    "nombre": "Valentina",
    "edad": 25,
    "intereses": ["lectura", "viajes", "cocina"]
  },
  {
    "_id": "...",
    "nombre": "Camila",
    "edad": 22,
    "intereses": ["arte", "fotografía", "lectura"]
  }
]
```

### Respuesta de error

```json
// Response (400):
{
  "error": "La edad debe ser un número entero entre 18 y 120"
}
```

---

## Diseño del Frontend

### Lineamientos de estilo

- **Paleta de colores**: rosa profundo (`#e11d48`), coral (`#fb7185`), violeta (`#7c3aed`), fondo oscuro (`#1e1b2e`), texto claro (`#f8fafc`).
- **Tipografía**: importar `Inter` de Google Fonts.
- **Tarjetas**: bordes redondeados, sombras suaves, efecto hover con transición.
- **Badges de intereses**: chips con fondo de color semitransparente y borde redondeado.
- **Responsivo**: debe verse bien en pantallas de escritorio y móvil.
- **Feedback visual**: estados de carga, mensajes de éxito/error con colores distintos.

### Layout de referencia

> El siguiente diagrama es solo referencia visual. No reproducirlo literalmente en HTML.

```
┌───────────────────────────────────────────────────┐
│                Encuentra Tu Amante Ideal           │
├───────────────────────────────────────────────────┤
│                                                    │
│  ┌─── Registrar Nuevo Amante ──────────────────┐  │
│  │  Nombre: [___________]                       │  │
│  │  Edad:   [___]                               │  │
│  │  Intereses: [____________________]           │  │
│  │              (separados por coma)            │  │
│  │                          [Registrar]         │  │
│  └──────────────────────────────────────────────┘  │
│                                                    │
│  ┌─── Buscar por Interés ──────────────────────┐  │
│  │  Interés: [___________]  [Buscar]           │  │
│  └──────────────────────────────────────────────┘  │
│                                                    │
│  ┌─── Resultados ──────────────────────────────┐  │
│  │  ┌────────┐  ┌────────┐  ┌────────┐        │  │
│  │  │  Card  │  │  Card  │  │  Card  │        │  │
│  │  └────────┘  └────────┘  └────────┘        │  │
│  └──────────────────────────────────────────────┘  │
│                                                    │
└───────────────────────────────────────────────────┘
```

---

## Orden de Implementación

Generar los archivos en este orden:

1. `backend/package.json`
2. `backend/src/config/database.js`
3. `backend/src/models/amante.model.js`
4. `backend/src/dtos/crear-amante.dto.js`
5. `backend/src/repositories/amante.repository.js`
6. `backend/src/services/amante.service.js`
7. `backend/src/controllers/amante.controller.js`
8. `backend/src/routes/amante.routes.js`
9. `backend/src/seed/seed.js`
10. `backend/src/app.js`
11. `frontend/package.json` y `frontend/vite.config.js`
12. `frontend/src/index.css` y `frontend/src/App.css`
13. `frontend/src/services/amante.service.js`
14. `frontend/src/components/` (todos los componentes)
15. `frontend/src/App.jsx` y `frontend/src/main.jsx`
16. `frontend/index.html`

---

## Instrucciones de Ejecución

### Prerrequisitos

1. **Node.js** v18 o superior instalado.
2. **MongoDB** corriendo localmente en `mongodb://localhost:27017`.

### Iniciar el Backend

```bash
cd backend
npm install
npm run dev
```

El servidor estará disponible en `http://localhost:3000`.

### Iniciar el Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## Lo que NO debes hacer

- No usar TypeScript; JavaScript puro con ES Modules (`"type": "module"` en `package.json`).
- No agregar dependencias que no estén listadas en este documento.
- No dejar código placeholder ni comentarios tipo "TODO".
- No usar librerías de UI como Material UI, Chakra, Ant Design, etc.
- No implementar autenticación ni autorización.
- No crear enrutamiento en el frontend (es una sola página SPA).
- No hacer queries al ORM desde el controller; siempre pasar por service y repository.

---

## Verificación Final

Una vez ambos servicios estén corriendo:

1. **Seed automático**: al iniciar el backend, la consola debe mostrar un mensaje confirmando que los datos de seed se cargaron (o que ya existían).
2. **Crear amante**: desde el formulario del frontend, llenar los campos y enviar. El nuevo perfil debe aparecer en la lista.
3. **Buscar por interés**: escribir un interés (ej. "lectura") y hacer clic en buscar. Solo deben aparecer los perfiles que contengan ese interés.
4. **Validaciones**: intentar enviar un formulario con datos inválidos (nombre vacío, edad menor a 18, sin intereses). La API debe devolver un error `400` y el frontend debe mostrarlo.
5. **Probar con curl**:

```bash
# Crear amante
curl -X POST http://localhost:3000/amantes \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Test","edad":25,"intereses":["prueba"]}'

# Buscar por interés
curl http://localhost:3000/amantes?interes=viajes
```

6. **CORS**: verificar que el frontend en `http://localhost:5173` puede comunicarse con el backend en `http://localhost:3000` sin errores de CORS.
7. **Capas**: verificar que el controller no accede directamente a Mongoose, que el service no accede a `req`/`res`, y que el repository es la única capa que interactúa con MongoDB.
