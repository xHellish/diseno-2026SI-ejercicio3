# Backend — Encuentra Tu Amante Ideal

API REST construida con Node.js, Express y MongoDB.

## Requisitos

- Node.js v18+
- MongoDB corriendo localmente en `mongodb://localhost:27017`

## Instalación

```bash
npm install
```

## Ejecución

```bash
# Desarrollo (con hot-reload)
npm run dev

# Producción
npm start
```

El servidor queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/amantes` | Crear un nuevo amante |
| `GET` | `/amantes` | Obtener todos los amantes |
| `GET` | `/amantes?interes=x` | Buscar amantes por interés |

## Arquitectura

```
Request → Controller → Service → Repository → MongoDB
               ↑              ↑
              DTO           Model
```
