import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-registro-curso',
  templateUrl: './registro-curso.page.html',
  styleUrls: ['./registro-curso.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class RegistroCursoPage implements OnInit {
  cursoForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.cursoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(5)]],
      instructor: ['', [Validators.required]],
      duracion: ['', [Validators.required, Validators.min(6)]], // Mínimo 6 horas (Mayor a 5)
      cupos: ['', [Validators.required, Validators.pattern(/^[1-9]\d*$/)]] // Entero positivo
    });
  }

  guardarCurso() {
    if (this.cursoForm.valid) {
      console.log('¡Formulario Válido! Datos del curso:', this.cursoForm.value);
    }
  }
}