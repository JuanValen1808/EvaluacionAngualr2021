import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { CatalogComponent } from './pages/catalog/catalog';
import { SpeciesDetailComponent } from './pages/species-detail/species-detail';
import { ShopComponent } from './pages/shop/shop';
import { ContactComponent } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'catalogo', component: CatalogComponent },
  { path: 'especie/:id', component: SpeciesDetailComponent },
  { path: 'tienda', component: ShopComponent },
  { path: 'contacto', component: ContactComponent },
  { path: '**', redirectTo: '' }
];