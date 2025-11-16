# API Transportista

API REST para gestión de conductores de transporte.

## 🚀 Características

- CRUD completo de conductores
- Base de datos PostgreSQL
- Arquitectura REST
- CORS habilitado
- Listo para deploy en Render

## 📦 Instalación local

```bash
npm install
```

## 🔧 Configuración

Crear archivo `.env`:
```
DATABASE_URL=postgresql://usuario:password@localhost:5432/transportista_db
PORT=3000
```

## 🗄️ Base de datos

Ejecutar el script SQL en PostgreSQL:
```bash
psql -d transportista_db -f database.sql
```

## 🏃‍♂️ Ejecutar

```bash
npm start
```

## 📡 Endpoints

- `GET /` - Estado de la API
- `GET /conductores` - Listar todos los conductores
- `GET /conductores/:licencia` - Obtener conductor por licencia
- `POST /conductores` - Crear nuevo conductor

### Ejemplo POST:
```json
{
  "nombre": "Juan",
  "apellido": "Pérez", 
  "licencia": "ABC123",
  "telefono": "+1234567890"
}
```

## 🌐 Deploy en Render

### Paso 1: Base de datos
1. Crear PostgreSQL Database en Render
2. Copiar la `DATABASE_URL` generada

### Paso 2: Web Service  
1. Conectar repositorio GitHub
2. Configurar:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** `DATABASE_URL` (de la base de datos creada)

### Paso 3: Configurar tablas
Ejecutar `database.sql` en la consola de la base de datos de Render.

## 🔒 Variables de entorno en Render

- `DATABASE_URL`: URL de conexión a PostgreSQL (auto-generada)
- `PORT`: Puerto del servidor (auto-asignado por Render)