import { createContext, useContext, useState, ReactNode, useEffect } from "react"

export type Product = {
  id: number
  name: string
  price: number
  quantity?: number
}

type CartContextType = {
  cart: Product[]
  addToCart: (product: Product) => void
  updateQuantity: (productId: number, quantity: number) => void
  removeFromCart: (productId: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<Product[]>(() => {
    // Cargar desde localStorage en la inicialización
    const storedCart = localStorage.getItem("cart")
    if (storedCart) {
      try {
        return JSON.parse(storedCart)
      } catch {
        return []
      }
    }
    return []
  })

  // 🔹 Guardar carrito en localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id)
      if (existing) {
        return prev.map(p =>
          p.id === product.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) return removeFromCart(productId)
    setCart(prev => prev.map(p => p.id === productId ? { ...p, quantity } : p))
  }

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(p => p.id !== productId))
  }

  const clearCart = () => {
    setCart([]) // 🔹 Solo limpiar cuando la compra es exitosa
  }

  const totalItems = cart.reduce((sum, p) => sum + (p.quantity || 1), 0)
  const totalPrice = cart.reduce((sum, p) => sum + (p.price * (p.quantity || 1)), 0)

  return (
    <CartContext.Provider
      value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider")
  return context
}
