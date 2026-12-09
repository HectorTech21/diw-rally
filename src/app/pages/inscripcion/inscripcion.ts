import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

// Página: formulario de inscripción de participante y vehículo
@Component({
  selector: 'app-inscripcion',
  imports: [ReactiveFormsModule],
  templateUrl: './inscripcion.html',
  styleUrl: './inscripcion.scss',
})
export class Inscripcion {
  categorias = ['Preguerra', 'Deportivo', 'Gran Turismo', 'Berlina', 'Rally'];

  // Año máximo: el vehículo debe tener al menos 30 años
  anioMaximo = new Date().getFullYear() - 30;

  // Estado del envío
  enviado = signal(false);
  intentoEnviar = signal(false);
  nombreInscrito = signal('');

  // Campos del formulario con sus validaciones
  formulario = new FormGroup({
    // Datos del participante
    nombre: new FormControl('', [Validators.required, Validators.minLength(2)]),
    apellidos: new FormControl('', [Validators.required, Validators.minLength(2)]),
    dni: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}[A-Za-z]$/)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', [Validators.required, Validators.pattern(/^[6789][0-9]{8}$/)]),
    copiloto: new FormControl(''),

    // Datos del vehículo
    marca: new FormControl('', [Validators.required]),
    modelo: new FormControl('', [Validators.required]),
    anio: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(1900),
      Validators.max(this.anioMaximo),
    ]),
    categoria: new FormControl('', [Validators.required]),
    matricula: new FormControl('', [Validators.required, Validators.minLength(4)]),
    comentarios: new FormControl('', [Validators.maxLength(300)]),

    // Aceptar el reglamento es obligatorio
    reglamento: new FormControl(false, [Validators.requiredTrue]),
  });

  // Devuelve true si el campo tiene errores y el usuario ya lo ha tocado
  campoInvalido(nombreCampo: string): boolean {
    const campo = this.formulario.get(nombreCampo);
    return !!campo && campo.invalid && (campo.touched || this.intentoEnviar());
  }

  // Comprueba si un campo tiene un error concreto (required, email, min...)
  tieneError(nombreCampo: string, error: string): boolean {
    const campo = this.formulario.get(nombreCampo);
    return !!campo && campo.hasError(error);
  }

  enviar() {
    this.intentoEnviar.set(true);

    if (this.formulario.invalid) {
      // Marca todos los campos para que se vean los errores
      this.formulario.markAllAsTouched();
      return;
    }

    // Aquí se mandarían los datos a un servidor; de momento solo se muestra un mensaje
    this.nombreInscrito.set(this.formulario.value.nombre ?? '');
    this.enviado.set(true);
    this.intentoEnviar.set(false);
    this.formulario.reset({ reglamento: false });
  }

  borrar() {
    this.intentoEnviar.set(false);
    this.formulario.reset({ reglamento: false });
  }

  nuevaInscripcion() {
    this.enviado.set(false);
  }
}
