import { Link } from "react-router-dom"
import { useCart } from "../CartContext"
import logo from "../assets/logo.jpg"

export default function Header() {
  const { totalItems } = useCart()
  
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "16px 40px",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
      color: "#fff",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <Link to="/" style={{ 
        textDecoration: "none",
        display: "flex",
        alignItems: "center"
      }}>
        <img src={logo} alt="Logo Tienda" style={{ height: "70px", width: "auto" }} />
      </Link>
      
      <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
        <button style={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          border: "none",
          color: "#fff",
          padding: "10px 15px",
          borderRadius: "8px",
          fontSize: "24px",
          cursor: "pointer",
          transition: "all 0.3s ease",
          display: "flex",
          alignItems: "center"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)"
        }}>
          👤
        </button>

        <Link to="/cart" style={{ 
          position: "relative",
          textDecoration: "none",
          fontSize: "36px"
        }}>
          🛒
          {totalItems > 0 && (
            <span style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              backgroundColor: "#ff4757",
              color: "#fff",
              borderRadius: "50%",
              width: "24px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: "bold"
            }}>
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
