import { useState } from "react"
import { useCart } from "../CartContext"

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, totalPrice } = useCart()
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null)
  const [loading, setLoading] = useState(false)

  const showMessage = (text: string, type: "success" | "error") => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 4000)
  }

  const handleCheckout = async () => {
    if (cart.length === 0) {
      showMessage("El carrito está vacío", "error")
      return
    }

    setLoading(true)
    try {
      const res = await fetch("http://127.0.0.1:8000/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          totalPrice: totalPrice,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        showMessage(data.error || "Error al procesar la compra", "error")
        return
      }

      showMessage("¡Compra realizada con éxito! Gracias por tu compra.", "success")
      setTimeout(() => clearCart(), 2000)
    } catch (err) {
      console.error(err)
      showMessage("Error de conexión con el servidor", "error")
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) return (
    <div style={{
      padding: "80px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "60vh"
    }}>
      <p style={{
        fontSize: "48px",
        marginBottom: "20px"
      }}>
        🛒
      </p>
      <h2 style={{
        color: "#333",
        fontSize: "32px",
        marginBottom: "10px",
        textAlign: "center"
      }}>
        Tu carrito está vacío
      </h2>
      <p style={{
        color: "#666",
        fontSize: "18px",
        textAlign: "center",
        maxWidth: "400px"
      }}>
        Parece que no has agregado ningún producto. ¡Ve a explorar nuestras ofertas!
      </p>
    </div>
  )

  return (
    <div style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{ color: "#333", marginBottom: "30px", fontSize: "40px", textAlign: "center" }}>Carrito de compras</h2>

      {message && (
        <>
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.4)",
            zIndex: 999
          }} />
          <div style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: message.type === "success" ? "#d4edda" : "#f8d7da",
            color: message.type === "success" ? "#155724" : "#721c24",
            border: `2px solid ${message.type === "success" ? "#c3e6cb" : "#f5c6cb"}`,
            borderRadius: "8px",
            padding: "32px 48px",
            zIndex: 1000,
            boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            textAlign: "center",
            maxWidth: "400px"
          }}>
            <p style={{ margin: 0, fontSize: "18px", fontWeight: "500" }}>{message.text}</p>
          </div>
        </>
      )}

      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "30px", backgroundColor: "#fff" }}>
        <thead>
          <tr style={{ backgroundColor: "#f8f9fa" }}>
            <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", color: "#333" }}>Nombre</th>
            <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", color: "#333" }}>Precio</th>
            <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", color: "#333" }}>Cantidad</th>
            <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "left", color: "#333" }}>Subtotal</th>
            <th style={{ border: "1px solid #ddd", padding: "12px", textAlign: "center", color: "#333" }}>Acción</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.id}>
              <td style={{ border: "1px solid #ddd", padding: "12px", color: "#333" }}>{item.name}</td>
              <td style={{ border: "1px solid #ddd", padding: "12px", color: "#333" }}>${item.price.toLocaleString('es-ES')}</td>
              <td style={{ border: "1px solid #ddd", padding: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", justifyContent: "center" }}>
                  <button
                    onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#ffc107",
                      color: "#333",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: "bold",
                      minWidth: "35px"
                    }}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    disabled
                    value={item.quantity}
                    style={{ 
                      width: "50px",
                      padding: "8px",
                      border: "1px solid #ddd",
                      borderRadius: "4px",
                      backgroundColor: "#f9f9f9",
                      color: "#333",
                      fontSize: "14px",
                      textAlign: "center"
                    }}
                  />
                  <button
                    onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                    style={{
                      padding: "6px 10px",
                      backgroundColor: "#28a745",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "16px",
                      fontWeight: "bold",
                      minWidth: "35px"
                    }}
                  >
                    +
                  </button>
                </div>
              </td>
              <td style={{ border: "1px solid #ddd", padding: "12px", color: "#333" }}>
                ${(item.price * (item.quantity || 1)).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "12px", textAlign: "center" }}>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    padding: "6px 10px",
                    backgroundColor: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "16px",
                    lineHeight: "1"
                  }}
                  title="Eliminar"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "30px" }}>
        <h3 style={{ color: "#333", margin: 0 }}>Total: ${totalPrice.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          onClick={handleCheckout}
          disabled={loading || message !== null}
          style={{
            padding: "14px 40px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: loading || message !== null ? "not-allowed" : "pointer",
            opacity: loading || message !== null ? 0.6 : 1,
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          {loading ? "Procesando..." : "✓ Finalizar compra"}
        </button>
      </div>
    </div>
  )
}
