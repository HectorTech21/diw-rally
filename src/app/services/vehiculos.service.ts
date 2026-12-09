import { Injectable } from '@angular/core';
import { Vehiculo } from '../models/vehiculo';
import datosVehiculos from '../data/vehiculos.json';

// Servicio que lee los vehículos del JSON local (mock)
@Injectable({ providedIn: 'root' })
export class VehiculosService {
  private vehiculos: Vehiculo[] = datosVehiculos;

  obtenerTodos(): Vehiculo[] {
    return this.vehiculos;
  }

  obtenerDestacados(): Vehiculo[] {
    return this.vehiculos.filter((vehiculo) => vehiculo.destacado);
  }

  obtenerPorId(id: number): Vehiculo | undefined {
    return this.vehiculos.find((vehiculo) => vehiculo.id === id);
  }
}
