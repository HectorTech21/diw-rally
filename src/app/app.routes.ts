import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Catalogo } from './pages/catalogo/catalogo';
import { FichaVehiculo } from './pages/ficha-vehiculo/ficha-vehiculo';
import { Itinerario } from './pages/itinerario/itinerario';
import { Inscripcion } from './pages/inscripcion/inscripcion';
import { GuiaEstilo } from './pages/guia-estilo/guia-estilo';

// Rutas de la aplicación (cada una carga un componente standalone)
export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio | I Rally Classic Motor' },
  { path: 'catalogo', component: Catalogo, title: 'Catálogo | I Rally Classic Motor' },
  { path: 'catalogo/:id', component: FichaVehiculo, title: 'Ficha técnica | I Rally Classic Motor' },
  { path: 'itinerario', component: Itinerario, title: 'Itinerario | I Rally Classic Motor' },
  { path: 'inscripcion', component: Inscripcion, title: 'Inscripción | I Rally Classic Motor' },
  { path: 'guia-estilo', component: GuiaEstilo, title: 'Guía de estilo | I Rally Classic Motor' },
  // Cualquier ruta desconocida vuelve al inicio
  { path: '**', redirectTo: '' },
];
