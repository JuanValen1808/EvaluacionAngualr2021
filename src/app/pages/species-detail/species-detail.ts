// src/app/pages/species-detail/species-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService } from '../../services/data';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-species-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './species-detail.html',
  styleUrl: './species-detail.css'
})
export class SpeciesDetailComponent implements OnInit {
  especie: any;

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}

  ngOnInit() {
    // 1. Obtener el ID de la URL
    const id = Number(this.route.snapshot.paramMap.get('id'));

    // 2. Buscar en todos los datos (Fauna, Flora y Eco)
    this.dataService.getFauna().subscribe(fauna => {
      this.especie = fauna.find(e => e.id === id);
      if (!this.especie) {
        this.dataService.getFlora().subscribe(flora => {
          this.especie = flora.find(e => e.id === id);
          if (!this.especie) {
            this.dataService.getEcosistemas().subscribe(eco => {
              this.especie = eco.find(e => e.id === id);
            });
          }
        });
      }
    });
  }
}