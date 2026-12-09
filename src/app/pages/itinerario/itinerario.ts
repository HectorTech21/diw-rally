import { Component } from '@angular/core';

// Página: Itinerario y programa oficial
@Component({
  selector: 'app-itinerario',
  imports: [],
  templateUrl: './itinerario.html',
  styleUrl: './itinerario.scss',
})
export class Itinerario {
  // Cronograma de la jornada
  programa = [
    { hora: '08:00', actividad: 'Recepción de participantes', detalle: 'Entrega de dorsales y verificaciones técnicas en la Plaza del Azoguejo.' },
    { hora: '09:00', actividad: 'Briefing de pilotos', detalle: 'Explicación del reglamento de regularidad y del libro de ruta.' },
    { hora: '09:30', actividad: 'Salida del primer vehículo', detalle: 'Los coches salen cada minuto por orden de dorsal.' },
    { hora: '11:00', actividad: 'Control de paso en San Ildefonso', detalle: 'Parada junto al Palacio Real de La Granja.' },
    { hora: '12:30', actividad: 'Tramo de regularidad en Rascafría', detalle: 'Media impuesta de 40 km/h con controles secretos.' },
    { hora: '14:00', actividad: 'Comida en Pedraza', detalle: 'Comida de hermandad en la plaza de la villa medieval.' },
    { hora: '17:00', actividad: 'Concentración en Segovia', detalle: 'Exposición de todos los vehículos abierta al público.' },
    { hora: '19:00', actividad: 'Entrega de premios', detalle: 'Premios de regularidad, elegancia y mejor restauración.' },
  ];

  // Etapas de la ruta
  etapas = [
    { numero: 1, tramo: 'Segovia → San Ildefonso', distancia: 12, tipo: 'Enlace' },
    { numero: 2, tramo: 'San Ildefonso → Puerto de Navacerrada', distancia: 16, tipo: 'Regularidad' },
    { numero: 3, tramo: 'Puerto de Navacerrada → Rascafría', distancia: 28, tipo: 'Regularidad' },
    { numero: 4, tramo: 'Rascafría → Pedraza', distancia: 58, tipo: 'Enlace' },
    { numero: 5, tramo: 'Pedraza → Segovia', distancia: 37, tipo: 'Regularidad' },
  ];
}
