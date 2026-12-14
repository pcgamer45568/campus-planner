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
<img width="500" height="600" alt="1000095512" src="https://github.com/user-attachments/assets/f11fb204-db21-4b5b-ad0d-b3982784567f" />
<img width="500" height="600" alt="1000095513" src="https://github.com/user-attachments/assets/34fe4e61-1c01-4608-afae-2755f8e06677" />
<img width="500" height="600" alt="1000095509" src="https://github.com/user-attachments/assets/e86af3c4-f308-46ae-89c9-9d02cd320433" />
<img width="500" height="600" alt="1000095511" src="https://github.com/user-attachments/assets/9763b973-59aa-423f-a4e3-1a6376130899" />




## Equipo
_Diana Lucia Chaidez Puga 

Omar Alexis Molina Espinoza 

Jose Raul Vazquez Zamora

Omar Cardenas Rivas

