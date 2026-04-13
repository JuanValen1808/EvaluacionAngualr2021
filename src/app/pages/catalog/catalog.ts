import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router'; // 1. Agregamos ActivatedRoute
import { DataService } from '../../services/data';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class CatalogComponent implements OnInit {
  todasLasEspecies: any[] = [];
  especiesFiltradas: any[] = [];
  categoriaActual: string = 'todos';

  // 2. Inyectamos ActivatedRoute en el constructor
  constructor(
    private dataService: DataService,
    private route: ActivatedRoute 
  ) {}

  ngOnInit() {
    console.log('Iniciando carga de datos...');

    this.dataService.getFauna().subscribe({
      next: (fauna) => {
        this.todasLasEspecies = [...this.todasLasEspecies, ...fauna];
        
        this.dataService.getFlora().subscribe(flora => {
          this.todasLasEspecies = [...this.todasLasEspecies, ...flora];
          
          this.dataService.getEcosistemas().subscribe(eco => {
            this.todasLasEspecies = [...this.todasLasEspecies, ...eco];
            
            // 3. Una vez cargados los datos, revisamos si venimos con un filtro desde la Home
            this.route.queryParams.subscribe(params => {
              const filtroCapa = params['filtro'];
              if (filtroCapa) {
                this.filtrar(filtroCapa);
              } else {
                this.especiesFiltradas = this.todasLasEspecies;
              }
            });

            console.log('Lista final combinada:', this.especiesFiltradas);
          });
        });
      },
      error: (err) => {
        console.error('ERROR al cargar los datos:', err);
      }
    });
  }

  filtrar(categoria: string) {
    this.categoriaActual = categoria;
    if (categoria === 'todos') {
      this.especiesFiltradas = this.todasLasEspecies;
    } else {
      this.especiesFiltradas = this.todasLasEspecies.filter(e => e.categoria === categoria);
    }
  }
}