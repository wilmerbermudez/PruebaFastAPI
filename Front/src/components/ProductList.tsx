import { useEffect, useState } from "react"
import type { Product } from "../types/Product"
import { getProducts } from "../services/productService"
import { useCart } from "../CartContext"

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState<{ text: string; type: "success" | "info" } | null>(null)
  const { addToCart, cart } = useCart()

  useEffect(() => {
    getProducts().then(setProducts).finally(() => setLoading(false))
  }, [])

  const handleAddToCart = (product: Product) => {
    const productExists = cart.some(p => p.id === product.id)

    if (productExists) {
      setMessage({ text: `"${product.name}" ya está en el carrito`, type: "info" })
    } else {
      setMessage({ text: `"${product.name}" agregado con éxito`, type: "success" })
      addToCart(product)
    }

    // Limpiar mensaje después de 3 segundos
    setTimeout(() => setMessage(null), 3000)
  }

  if (loading) return <p>Cargando productos...</p>

  return (
    <div style={{ padding: "40px 20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2 style={{ color: "#333", marginBottom: "30px", fontSize: "36px", textAlign: "center" }}>Productos en Oferta</h2>

      {message && (
        <div style={{
          position: "fixed",
          top: "100px",
          right: "20px",
          backgroundColor: message.type === "success" ? "#d4edda" : "#cfe2ff",
          color: message.type === "success" ? "#155724" : "#084298",
          border: `2px solid ${message.type === "success" ? "#c3e6cb" : "#b6d4fe"}`,
          borderRadius: "8px",
          padding: "16px 24px",
          zIndex: 1000,
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          maxWidth: "300px"
        }}>
          <p style={{ margin: 0, fontSize: "14px", fontWeight: "500" }}>{message.text}</p>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", maxWidth: "1200px", width: "100%" }}>
        {products.map(product => (
          <div 
            key={product.id} 
            style={{ 
              border: "1px solid #ddd", 
              borderRadius: "8px",
              padding: "20px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)"
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)"
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)"
            }}
          >
            <h3 style={{ color: "#333", marginBottom: "10px", textAlign: "center" }}>{product.name}</h3>
            <p style={{ color: "#666", marginBottom: "15px", textAlign: "center" }}>Precio: ${product.price.toLocaleString('es-ES')}</p>
            <button 
              onClick={() => handleAddToCart(product)}
              style={{
                backgroundColor: "#667eea",
                color: "#fff",
                border: "none",
                padding: "8px 12px",
                borderRadius: "6px",
                fontSize: "18px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                width: "60px",
                height: "40px"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#764ba2"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#667eea"
              }}
            >
              🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
