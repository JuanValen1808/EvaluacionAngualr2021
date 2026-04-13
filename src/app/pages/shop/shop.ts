// src/app/pages/shop/shop.component.ts
import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data';
import { CartService } from '../../services/cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shop.html',
  styleUrl: './shop.css'
})
export class ShopComponent implements OnInit {
  productos: any[] = [];

  constructor(
    private dataService: DataService,
    public cartService: CartService // Público para usar en el HTML
  ) {}

  ngOnInit() {
    // Agrega getProductos() a tu DataService similar a los otros
    this.dataService.getProductos().subscribe(data => this.productos = data);
  }
}