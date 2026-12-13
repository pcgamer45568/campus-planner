# Campus Planner — Organizador académico

Aplicación móvil para que los estudiantes administren sus materias, tareas y horario de clases.
Proyecto integrador de Desarrollo de Aplicaciones Móviles.

## Tecnologías
React Native · Expo · TypeScript · Expo Router · Expo SQLite

## Funcionalidades
- **Inicio**: resumen de tareas pendientes, para hoy y vencidas, y próximas entregas.
- **Tareas**: crear, ver, editar, eliminar y marcar como completadas; filtro por estado; prioridad y materia.
- **Materias**: CRUD con profesor, salón y color.
- **Horario**: clases por día de la semana (CRUD).
- Formularios con validación de datos.
- Almacenamiento persistente local con SQLite.

## Estructura
```
app/          Pantallas y navegación (Expo Router)
components/   Componentes reutilizables
db/           Esquema SQLite y repositorios CRUD
types/        Tipos TypeScript
utils/        Utilidades de fecha y hora
```

## Instrucciones de ejecución
1. Instalar Node.js y la app **Expo Go** en el celular.
2. Clonar el repositorio e instalar dependencias:
   ```
   git clone <URL_DEL_REPOSITORIO>
   cd campus-planner
   npm install
   ```
3. Iniciar el proyecto:
   ```
   npx expo start
   ```
4. Escanear el código QR con Expo Go (celular y computadora en la misma red).

## Capturas de pantalla
_Agregar aquí las imágenes de Inicio, Tareas, Materias, Horario y formularios._

## Equipo
_Nombres de los integrantes._
