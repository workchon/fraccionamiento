import { Routes } from '@angular/router';
import { FraccionamientoComponent } from './components/fraccionamiento/fraccionamiento.component';

export const routes: Routes = [
  { path: '', component: FraccionamientoComponent },
  { path: '**', redirectTo: '' }
];

