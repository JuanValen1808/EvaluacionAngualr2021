import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  afiches: any[] = [];
  indiceActual: number = 0;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.getAfiches().subscribe(data => this.afiches = data);
  }

  siguiente() {
    this.indiceActual = (this.indiceActual + 1) % this.afiches.length;
  }

  anterior() {
    this.indiceActual = (this.indiceActual - 1 + this.afiches.length) % this.afiches.length;
  }
}