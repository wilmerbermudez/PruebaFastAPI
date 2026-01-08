import { BrowserRouter, Routes, Route } from "react-router-dom"
import ProductList from "./components/ProductList"
import CartPage from "./components/CartPage"
import Header from "./components/Header"
import Footer from "./components/Footer"
import { CartProvider } from "./CartContext"

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div style={{ display: "flex", flexDirection: "column", width: "100%", minHeight: "100vh" }}>
          <Header />
          <main style={{ flex: 1, width: "100%" }}>
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
