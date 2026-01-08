from sqlalchemy.orm import Session
from . import models

def get_products(db: Session):
    return db.query(models.Product).all()

def create_order(db: Session, items: list, total_price: float):
    """
    Crea un pedido con sus detalles
    items: lista de diccionarios con {id, name, price, quantity}
    """
    # Crear el pedido
    db_order = models.Order(total_price=total_price)
    db.add(db_order)
    db.flush()  # Obtener el ID del pedido sin hacer commit
    
    # Crear los items del pedido
    for item in items:
        subtotal = item["price"] * item["quantity"]
        db_order_item = models.OrderItem(
            order_id=db_order.id,
            product_id=item["id"],
            product_name=item["name"],
            quantity=item["quantity"],
            unit_price=item["price"],
            subtotal=subtotal
        )
        db.add(db_order_item)
    
    db.commit()
    db.refresh(db_order)
    return db_order
