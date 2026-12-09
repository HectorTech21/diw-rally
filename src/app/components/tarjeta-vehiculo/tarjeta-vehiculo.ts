import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Vehiculo } from '../../models/vehiculo';

// Tarjeta con el resumen de un vehículo (se usa en el catálogo y en el inicio)
@Component({
  selector: 'app-tarjeta-vehiculo',
  imports: [RouterLink],
  templateUrl: './tarjeta-vehiculo.html',
  styleUrl: './tarjeta-vehiculo.scss',
})
export class TarjetaVehiculo {
  // El vehículo llega desde el componente padre
  vehiculo = input.required<Vehiculo>();
}
