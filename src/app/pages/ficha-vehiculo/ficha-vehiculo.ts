import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';

// Página: ficha técnica de un vehículo (ruta /catalogo/:id)
@Component({
  selector: 'app-ficha-vehiculo',
  imports: [RouterLink],
  templateUrl: './ficha-vehiculo.html',
  styleUrl: './ficha-vehiculo.scss',
})
export class FichaVehiculo {
  private vehiculosService = inject(VehiculosService);

  // El router pasa el :id de la URL a este input
  id = input.required<string>();

  // Busca el vehículo cada vez que cambia el id
  vehiculo = computed(() => this.vehiculosService.obtenerPorId(Number(this.id())));
}
