// src/app/services/cart.ts
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  // Usamos 'signals' (lo nuevo de Angular) para que la UI se actualice sola
  items = signal<any[]>([]);
  isOpen = signal<boolean>(false);

  toggleCart() {
    this.isOpen.set(!this.isOpen());
  }

  addToCart(product: any) {
    const currentItems = this.items();
    const existing = currentItems.find(i => i.id === product.id);

    if (existing) {
      existing.cantidad++;
      this.items.set([...currentItems]);
    } else {
      this.items.set([...currentItems, { ...product, cantidad: 1 }]);
    }
    this.isOpen.set(true); // Abre el carrito al agregar
  }

  getTotal() {
    return this.items().reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  }
}