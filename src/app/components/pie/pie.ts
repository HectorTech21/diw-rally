import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Pie de página común a todas las secciones
@Component({
  selector: 'app-pie',
  imports: [RouterLink],
  templateUrl: './pie.html',
  styleUrl: './pie.scss',
})
export class Pie {
  anioActual = new Date().getFullYear();
}
