from app import models, database
from sqlalchemy.orm import Session

# Abrir sesión
db: Session = database.SessionLocal()

# Lista de productos
productos = [
    {"name": "Camiseta", "price": 25000.0},
    {"name": "Pantalón", "price": 40000.0},
    {"name": "Zapatos", "price": 60000.0},
]

# Agregar productos a la base de datos
for p in productos:
    prod = models.Product(name=p["name"], price=p["price"])
    db.add(prod)

db.commit()  # Guardar cambios
db.close()

print("Productos agregados correctamente.")
