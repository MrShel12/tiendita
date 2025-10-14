import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tienda',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tienda.html',
  styleUrls: ['./tienda.css']
})
export class Tienda {
  productos = [
    { nombre: 'Limón', precio: 5, imagen: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Lemon.jpg' },
    { nombre: 'Manzana', precio: 10, imagen: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg' },
    { nombre: 'Plátano', precio: 7, imagen: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg' },
  ];

  carrito = signal<{ [nombre: string]: number }>({});

  agregar(nombre: string) {
    const actual = this.carrito();
    this.carrito.set({
      ...actual,
      [nombre]: (actual[nombre] || 0) + 1
    });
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
  }

  listaCarrito = computed(() =>
    Object.entries(this.carrito()).map(([nombre, cantidad]) => ({ nombre, cantidad }))
  );
}
