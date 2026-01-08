# Frontend - Carrito de Compras React

## Requisitos

- Node.js 14+
- npm o yarn

## Instalación y Ejecución

### 1. Instala las dependencias
```bash
cd Front
npm install
```

### 2. Inicia el servidor de desarrollo
```bash
npm run dev
```

La aplicación correrá en `http://localhost:5173`

## Descripción Técnica

### Frameworks y Librerías

- **React**: Biblioteca UI con renderizado declarativo
- **TypeScript**: Tipado estático para mayor seguridad
- **Vite**: Bundler rápido y moderno
- **React Router**: Navegación entre páginas sin recargar

### Estructura del Proyecto

```
src/
├── components/
│   ├── ProductList.tsx    → Listado de productos con agregar al carrito
│   ├── CartPage.tsx       → Página del carrito y finalizar compra
│   └── Header.tsx         → Navegación
├── CartContext.tsx        → Context API para estado global del carrito
├── App.tsx                → Componente raíz
└── main.tsx               → Punto de entrada
```

### Gestión de Estado

- **React Context API**: Manejo centralizado del carrito sin Redux
- **localStorage**: Persistencia del carrito entre sesiones

### Decisiones de Arquitectura

✅ **Context API** por simplicidad en comparación con Redux
✅ **TypeScript** para prevenir errores de tipos
✅ **Vite** por hot reload más rápido que Create React App
✅ **localStorage** para guardar carrito automáticamente
✅ **Componentes funcionales** con hooks en lugar de clases

### Flujo Principal

1. **ProductList** → Muestra productos y permite agregar al carrito
2. **CartContext** → Actualiza estado global y localStorage
3. **CartPage** → Muestra carrito y permite finalizar compra
4. **API Backend** → Guarda pedido en base de datos
