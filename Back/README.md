# Backend - API Carrito de Compras

## Requisitos

- Python 3.8+
- pip

## Instalación y Ejecución

### 1. Instala las dependencias
```bash
cd Back
pip install -r requirements.txt
```

### 2. Inicia el servidor
```bash
python -m uvicorn app.main:app --reload
```

El servidor correrá en `http://localhost:8000`

## Descripción Técnica

### Frameworks y Librerías

- **FastAPI**: Framework web moderno y rápido para construir APIs REST
- **SQLAlchemy**: ORM para interactuar con la base de datos
- **Uvicorn**: Servidor ASGI de alto rendimiento
- **Pydantic**: Validación de datos con tipos

### Base de Datos

- **SQLite**: Base de datos lightweight, integrada en Python

### Arquitectura

- **Modelos** (`models.py`): Definición de tablas (Product, Order, OrderItem)
- **CRUD** (`crud.py`): Funciones para crear, leer, actualizar y eliminar datos
- **Rutas** (`main.py`): Endpoints REST de la API
- **Base de Datos** (`database.py`): Configuración de conexión SQLite

### Endpoints Principales

```
GET  /products              → Obtener todos los productos
POST /cart                  → Guardar carrito como pedido
GET  /                      → Health check
```

### Decisiones de Arquitectura

✅ **SQLite** por simplicidad y sin dependencias externas
✅ **FastAPI** por velocidad y validación automática
✅ **Relaciones ORM** para integridad referencial entre Orders y OrderItems
✅ **CORS habilitado** para comunicación con frontend en localhost:3000
