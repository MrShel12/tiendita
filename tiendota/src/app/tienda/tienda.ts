import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Producto {
  nombre: string;
  precio: number;
  imagen: string;
  plural: string; // 👈 nuevo campo
}

@Component({
  selector: 'app-tienda',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tienda.html',
  styleUrls: ['./tienda.css']
})
export class Tienda {
  // ✅ Lista de productos con sus plurales correctos
  productos: Producto[] = [
    { nombre: 'Monster', plural: 'Monsters', precio: 45, imagen: 'data:image/jpeg;base64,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' },
    { nombre: 'Limón', plural: 'Limones', precio: 5, imagen: 'https://i.pinimg.com/1200x/8d/de/e5/8ddee54606751046f7be721b801b4bbc.jpg' },
    { nombre: 'Manzana', plural: 'Manzanas', precio: 10, imagen: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg' },
    { nombre: 'Plátano', plural: 'Plátanos', precio: 7, imagen: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg' },
  ];

  carrito = signal<{ [nombre: string]: number }>({});
  mensaje = signal<string>('');

  agregar(nombre: string) {
    const actual = this.carrito();
    this.carrito.set({
      ...actual,
      [nombre]: (actual[nombre] || 0) + 1
    });
    this.mensaje.set('');
  }

  quitar(nombre: string) {
    const actual = this.carrito();
    const cantidadActual = actual[nombre] || 0;
    if (cantidadActual > 1) {
      this.carrito.set({ ...actual, [nombre]: cantidadActual - 1 });
    } else {
      const copia = { ...actual };
      delete copia[nombre];
      this.carrito.set(copia);
    }
    this.mensaje.set('');
  }

  // 🧮 Calcula lista del carrito con precio total por producto
  listaCarrito = computed(() => {
    return Object.entries(this.carrito()).map(([nombre, cantidad]) => {
      const prod = this.productos.find(p => p.nombre === nombre)!;
      return {
        nombre,
        plural: prod.plural,
        cantidad,
        precioUnitario: prod.precio,
        subtotal: prod.precio * cantidad
      };
    });
  });

  // 💰 Total general del carrito
  total = computed(() =>
    this.listaCarrito().reduce((acc, item) => acc + item.subtotal, 0)
  );

  // 🛍️ Confirmar compra
  confirmarCompra() {
    if (this.listaCarrito().length === 0) {
      this.mensaje.set('El carrito está vacío.');
      return;
    }
    this.carrito.set({});
    this.mensaje.set('¡Gracias por su compra! 🛍️');
  }
}
