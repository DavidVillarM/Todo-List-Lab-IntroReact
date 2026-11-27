# Todo List App — Lab Introducción a React

Aplicación de lista de tareas hecha con **React + TypeScript + Vite**, como parte del lab de Tecnologías Emergentes (FIUNI).

## Cómo correr el proyecto

```bash
cd todo-app-list
npm install
npm run dev
```

Abrí la URL que muestra Vite (por defecto `http://localhost:5173`).

Para generar el build de producción:

```bash
npm run build
npm run preview
```

---

## Parte 1 — Mejoras elegidas

### 1. Persistencia en `localStorage`

Las tareas no se pierden al recargar la página. Se guardan bajo la clave `todo-tasks` en el `localStorage` del navegador.

Esto se implementa a través del custom hook `useLocalStorage` (ver Parte 2-A). En `App.tsx`:

```ts
const [tasks, setTasks] = useLocalStorage<Task[]>('todo-tasks', [])
```

### 3. Filtros de tareas

Se puede filtrar la lista con tres opciones:

- **Todas** — muestra todas las tareas
- **Pendientes** — solo las que aún no están completadas
- **Completadas** — solo las marcadas como hechas

El filtro vive en el estado local de `App` (`filter`) y el componente `FilterBar` permite cambiarlo. La lista que se renderiza es `filteredTasks`.

---

## Parte 2 — Integraciones avanzadas

Se implementaron **A** y **D**.

### A. `useEffect` + Custom Hook `useLocalStorage`

Archivo: `src/hooks/useLocalStorage.ts`

**Qué hace**

1. Al montar el componente, lee el valor guardado en `localStorage` con la `key` dada.
2. Si hay un valor válido (JSON parseable), lo usa como estado inicial; si no, usa el `initialValue`.
3. Con `useEffect`, cada vez que cambia el estado, lo vuelve a escribir en `localStorage` con `JSON.stringify`.

**Por qué un custom hook**

Encapsula la lógica de lectura/escritura para reutilizarla en cualquier estado que quieras persistir, sin repetir `useEffect` + `localStorage` en cada componente. La API es igual a `useState`: `[value, setValue]`.

### D. Librería UI + Animaciones

**Material UI (`@mui/material`)**

- Layout con `Container`, `Paper`, `Stack`
- Inputs y botones (`TextField`, `Button`, `ToggleButtonGroup`)
- Ítems de lista con checkbox e ícono de eliminar
- Tema personalizado en `src/theme.ts` (colores teal / coral, tipografía DM Sans)
- `ThemeProvider` + `CssBaseline` en `main.tsx`

**Framer Motion**

- En `TaskItem`: animación de entrada (fade + slide), salida al eliminar, y `layout` para reordenar suavemente
- En `TaskList`: `AnimatePresence` para animar montaje/desmontaje de ítems

---

## Estructura del proyecto

```
src/
  App.tsx                 # Lógica principal (CRUD + filtro)
  main.tsx                # Entry point + ThemeProvider
  theme.ts                # Tema MUI
  types.ts                # Task y TaskFilter
  hooks/
    useLocalStorage.ts    # Persistencia
  components/
    TaskInput.tsx         # Formulario para agregar
    FilterBar.tsx         # Filtros
    TaskList.tsx          # Lista animada
    TaskItem.tsx          # Ítem individual
```

## Funcionalidades

- Agregar tareas
- Marcar / desmarcar como completadas (click en la fila o checkbox)
- Eliminar tareas
- Filtrar por estado
- Persistencia automática en `localStorage`
