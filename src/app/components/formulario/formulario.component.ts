import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Alumnos } from '../../services/alumnos';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulario.component.html'
})
export class FormularioComponent {
  nuevoAlumno = { nombre: '', edad: 0, carrera: '' };
  mensajeError: string = '';

  constructor(private alumnoService: Alumnos) {}

  agregar() {
    this.mensajeError = '';

    if (this.nuevoAlumno.nombre.trim().length < 3) {
      this.mensajeError = 'El nombre debe tener al menos 3 letras.';
      return;
    }

    if (this.nuevoAlumno.edad <= 0 || this.nuevoAlumno.edad > 99) {
      this.mensajeError = 'Ingresa una edad válida (1 a 99 años).';
      return;
    }

    if (this.nuevoAlumno.carrera.trim() === '') {
      this.mensajeError = 'Por favor, coloca la carrera del alumno.';
      return;
    }

    this.alumnoService.agregarAlumno(this.nuevoAlumno).subscribe({
      next: () => {
        this.nuevoAlumno = { nombre: '', edad: 0, carrera: '' };
        window.location.reload();
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = 'Error al conectar con el servidor.';
      }
    });
  }
}