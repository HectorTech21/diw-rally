import { Component, computed, inject, signal } from '@angular/core';
import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';

// Página: Catálogo de vehículos con filtro en tiempo real
@Component({
  selector: 'app-catalogo',
  imports: [TarjetaVehiculo],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo {
  private vehiculosService = inject(VehiculosService);

  // Lista completa de vehículos (viene del JSON)
  vehiculos = signal(this.vehiculosService.obtenerTodos());

  // Categorías para los botones del filtro
  categorias = ['Todas', 'Preguerra', 'Deportivo', 'Gran Turismo', 'Berlina', 'Rally'];

  // Estado del filtro
  textoBusqueda = signal('');
  categoriaSeleccionada = signal('Todas');

  // Se recalcula solo cada vez que cambia alguno de los signals anteriores
  vehiculosFiltrados = computed(() => {
    const texto = this.textoBusqueda().toLowerCase().trim();
    const categoria = this.categoriaSeleccionada();

    return this.vehiculos().filter((vehiculo) => {
      const nombre = (vehiculo.marca + ' ' + vehiculo.modelo + ' ' + vehiculo.piloto).toLowerCase();
      const coincideTexto = nombre.includes(texto);
      const coincideCategoria = categoria === 'Todas' || vehiculo.categoria === categoria;
      return coincideTexto && coincideCategoria;
    });
  });

  cambiarTexto(evento: Event) {
    const campo = evento.target as HTMLInputElement;
    this.textoBusqueda.set(campo.value);
  }

  cambiarCategoria(categoria: string) {
    this.categoriaSeleccionada.set(categoria);
  }

  limpiarFiltros() {
    this.textoBusqueda.set('');
    this.categoriaSeleccionada.set('Todas');
  }
}
