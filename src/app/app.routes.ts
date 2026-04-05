import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Nosotros } from './pages/nosotros/nosotros';
import { Contacto } from './pages/contacto/contacto';
import { Portafolio } from './pages/portafolio/portafolio';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'nosotros', component: Nosotros },
  { path: 'portafolio', component: Portafolio },
  { path: 'contacto', component: Contacto },
  { path: '**', redirectTo: '' },
];
