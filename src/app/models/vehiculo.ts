// Estructura de cada vehículo del JSON
export interface Vehiculo {
  id: number;
  dorsal: number;
  marca: string;
  modelo: string;
  anio: number;
  categoria: string;
  potencia: number; // en CV
  cilindrada: number; // en cc
  pais: string;
  color: string;
  piloto: string;
  imagen: string;
  descripcion: string;
  historial: string[];
  destacado: boolean;
}
