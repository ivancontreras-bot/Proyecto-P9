import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Alumnos } from '../../services/alumnos';

@Component({
  selector: 'app-tabla-alumnos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla.component.html'
})
export class TablaComponent implements OnInit {
  listaAlumnos: any = [];

  constructor(
    private alumnoService: Alumnos,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.alumnoService.obtenerAlumnos().subscribe({
      next: (data) => {
        this.listaAlumnos = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }
}