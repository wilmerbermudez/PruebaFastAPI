from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from . import models, database, crud
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

# Crear la DB si no existe
models.Base.metadata.create_all(bind=database.engine)
app = FastAPI(title="Store API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modelos Pydantic para validación
class CartItem(BaseModel):
    id: int
    name: str
    price: float
    quantity: int

class CartRequest(BaseModel):
    items: List[CartItem]
    totalPrice: float

# Endpoint para obtener productos
@app.get("/products")
def read_products(db: Session = Depends(database.get_db)):
    products = crud.get_products(db)
    return [{"id": p.id, "name": p.name, "price": p.price} for p in products]

# Endpoint para guardar el carrito como pedido
@app.post("/cart")
def save_cart(cart_data: CartRequest, db: Session = Depends(database.get_db)):
    if not cart_data.items:
        return {"error": "El carrito está vacío"}
    
    try:
        # Convertir items a diccionario para la función CRUD
        items_list = [item.dict() for item in cart_data.items]
        order = crud.create_order(db, items_list, cart_data.totalPrice)
        
        return {
            "message": "Carrito guardado correctamente",
            "order_id": order.id,
            "total_price": order.total_price,
            "created_at": order.created_at
        }
    except Exception as e:
        return {"error": f"Error al guardar el carrito: {str(e)}"}

@app.get("/")
def read_root():
    return {"message": "Bienvenido a la tienda"}


