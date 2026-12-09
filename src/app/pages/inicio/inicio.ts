import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';

// Página: Inicio
@Component({
  selector: 'app-inicio',
  imports: [RouterLink, TarjetaVehiculo],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss',
})
export class Inicio {
  private vehiculosService = inject(VehiculosService);

  // Solo los vehículos marcados como destacados en el JSON
  destacados = this.vehiculosService.obtenerDestacados();
}
