import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './components/cabecera/cabecera';
import { Pie } from './components/pie/pie';

// Componente raíz: cabecera, contenido de cada ruta y pie
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecera, Pie],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  // Lleva el foco al contenido principal sin cambiar de ruta
  saltarAlContenido(evento: Event) {
    evento.preventDefault();
    document.getElementById('contenido')?.focus();
  }
}
