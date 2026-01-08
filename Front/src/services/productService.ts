import type { Product } from "../types/Product";


const API_URL = "http://127.0.0.1:8000";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Error al obtener productos");
  }

  return response.json();
}

export async function addToCart(productId: number) {
  const response = await fetch(`${API_URL}/cart/${productId}`, {
    method: "POST",
  });

  if (!response.ok) {
    throw new Error("Error al agregar al carrito");
  }

  return response.json();
}
