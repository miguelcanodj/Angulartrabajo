import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoCardComponent } from './producto-card/producto-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductoCardComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Lista de Productos';
  today = new Date();
  mostrarLista = true;

  nuevoProducto = '';
  products: string[] = ['Manzanas', 'Peras', 'Bananas'];

  toggleLista() {
    this.mostrarLista = !this.mostrarLista;
  }

  addProduct() {
    const p = this.nuevoProducto.trim();
    if (!p) return;
    this.products.push(p);
    this.nuevoProducto = '';
  }
}
