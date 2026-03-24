# Frontend — Encuentra Tu Amante Ideal

SPA construida con React 18 y Vite.

## Requisitos

- Node.js v18+
- Backend corriendo en `http://localhost:3000`

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Componentes

| Componente | Descripción |
|------------|-------------|
| `App.jsx` | Componente raíz, gestiona el estado global de resultados |
| `FormularioAmante.jsx` | Formulario controlado para registrar un nuevo amante |
| `BuscadorInteres.jsx` | Input + botón de búsqueda por interés |
| `ListaAmantes.jsx` | Grid de tarjetas con estados vacíos y de búsqueda |
| `TarjetaAmante.jsx` | Card con nombre, edad y badges de intereses |
