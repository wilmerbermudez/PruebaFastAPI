# 🛍️ Tienda - Ecommerce React + FastAPI

Un ecommerce moderno construido con React (TypeScript) para el frontend y FastAPI para el backend. Incluye carrito de compras con persistencia en localStorage y almacenamiento en base de datos SQLite.

## 📋 Características

✅ **Frontend:**
- React 18 + TypeScript
- Context API para gestión de estado
- localStorage para persistencia del carrito
- Diseño responsivo con Vite
- Notificaciones interactivas

✅ **Backend:**
- FastAPI con validación automática
- SQLAlchemy ORM
- SQLite para base de datos
- Endpoints REST

✅ **Funcionalidades:**
- Listado de productos
- Agregar productos al carrito
- Editar cantidades (botones +/-)
- Formato de moneda con separadores de miles
- Finalizar compra y almacenar en BD
- Guardado automático en localStorage

---

## 🚀 Inicio Rápido con Docker

### Requisitos
- Docker Desktop instalado desde https://www.docker.com/products/docker-desktop

### Ejecutar
```bash
docker-compose up
```

Luego accede a:
- **Frontend:** http://localhost:5173
- **Backend:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

---

## 🛠️ Instalación Manual (sin Docker)

### Frontend
```bash
cd Front
npm install
npm run dev
```
Accede a: http://localhost:5173

### Backend
```bash
cd Back
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```
Accede a: http://localhost:8000

---

## 📁 Estructura del Proyecto

```
Prueba/
├── Front/                 # React + TypeScript
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── ProductList.tsx
│   │   │   ├── CartPage.tsx
│   │   │   └── Footer.tsx
│   │   ├── CartContext.tsx
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.ts
│
├── Back/                  # FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── crud.py
│   │   └── database.py
│   ├── Dockerfile
│   ├── requirements.txt
│   └── README.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

---

## 📚 Documentación Detallada

- [Frontend README](Front/README.md)
- [Backend README](Back/README.md)

---

## 🔗 Endpoints Principales

**GET /products**
- Obtiene todos los productos

**POST /cart**
- Guarda un carrito como pedido
- Body: `{ items: [...], totalPrice: number }`
- Response: `{ order_id, total_price, message, created_at }`

---

## 🎯 Flujo de Uso

1. **Ver productos** → Página principal lista todos los productos
2. **Agregar carrito** → Click en 🛒 agrega producto al carrito
3. **Editar carrito** → Ajusta cantidades con +/-
4. **Finalizar** → Click en "Finalizar compra" guarda en BD y limpia carrito
5. **Persistencia** → Al recargar, el carrito se recupera de localStorage

---

## 💾 Base de Datos

**Tablas:**
- `products` - Listado de productos
- `orders` - Pedidos realizados
- `order_items` - Detalles de cada pedido

Ver todos los pedidos:
```bash
sqlite3 Back/database.db
SELECT * FROM orders;
```

---

## 🐳 Comandos Docker Útiles

```bash
# Iniciar servicios
docker-compose up

# Iniciar en background
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down

# Reconstruir imágenes
docker-compose build --no-cache
```

---

## 👨‍💻 Stack Tecnológico

**Frontend:**
- React 18
- TypeScript
- Vite
- React Router DOM
- Context API

**Backend:**
- Python 3.11
- FastAPI
- SQLAlchemy
- SQLite
- Uvicorn

---

## 📝 Notas

- El carrito se guarda automáticamente en localStorage
- Los datos persisten entre sesiones
- Solo se limpian cuando se finaliza la compra
- Los precios se muestran con separador de miles

---

## 📧 Autor

**Creado por:** HakunnamattDev

---

**Última actualización:** 7 de Enero, 2026
