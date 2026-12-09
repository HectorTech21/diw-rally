import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';

// Página: guía de estilo con los tokens y componentes de la web
@Component({
  selector: 'app-guia-estilo',
  imports: [RouterLink, TarjetaVehiculo],
  templateUrl: './guia-estilo.html',
  styleUrl: './guia-estilo.scss',
})
export class GuiaEstilo {
  private vehiculosService = inject(VehiculosService);

  // Vehículo de ejemplo para enseñar la tarjeta
  vehiculoEjemplo = this.vehiculosService.obtenerTodos()[3];

  // Paleta de colores (la clase pinta la muestra con la variable de _variables.scss)
  colores = [
    { nombre: 'British Racing Green', variable: '$color-verde', hex: '#004225', clase: 'verde' },
    { nombre: 'Verde oscuro', variable: '$color-verde-oscuro', hex: '#002b18', clase: 'verde-oscuro' },
    { nombre: 'Verde claro', variable: '$color-verde-claro', hex: '#2f6b4f', clase: 'verde-claro' },
    { nombre: 'Burdeos', variable: '$color-burdeos', hex: '#6d1a2a', clase: 'burdeos' },
    { nombre: 'Burdeos oscuro', variable: '$color-burdeos-oscuro', hex: '#4a0f1b', clase: 'burdeos-oscuro' },
    { nombre: 'Cuero', variable: '$color-cuero', hex: '#8b5a2b', clase: 'cuero' },
    { nombre: 'Cuero claro', variable: '$color-cuero-claro', hex: '#c6a274', clase: 'cuero-claro' },
    { nombre: 'Cromo', variable: '$color-cromo', hex: '#c0c4c8', clase: 'cromo' },
    { nombre: 'Cromo oscuro', variable: '$color-cromo-oscuro', hex: '#6e757b', clase: 'cromo-oscuro' },
    { nombre: 'Crema (fondo)', variable: '$color-crema', hex: '#f5efe3', clase: 'crema' },
    { nombre: 'Papel (tarjetas)', variable: '$color-papel', hex: '#fbf8f1', clase: 'papel' },
    { nombre: 'Tinta (texto)', variable: '$color-tinta', hex: '#1e1b18', clase: 'tinta' },
    { nombre: 'Error', variable: '$color-error', hex: '#a3172f', clase: 'error' },
    { nombre: 'Foco', variable: '$color-foco', hex: '#d4a017', clase: 'foco' },
  ];

  // Escala de espaciados
  espacios = [
    { variable: '$espacio-xs', valor: '0.25rem', clase: 'xs' },
    { variable: '$espacio-s', valor: '0.5rem', clase: 's' },
    { variable: '$espacio-m', valor: '1rem', clase: 'm' },
    { variable: '$espacio-l', valor: '1.5rem', clase: 'l' },
    { variable: '$espacio-xl', valor: '2rem', clase: 'xl' },
    { variable: '$espacio-xxl', valor: '3rem', clase: 'xxl' },
  ];

  // Variantes de botón que se enseñan en cada estado
  variantesBoton = [
    { nombre: 'Principal', clase: '' },
    { nombre: 'Burdeos', clase: 'boton--burdeos' },
    { nombre: 'Contorno', clase: 'boton--contorno' },
  ];
}
