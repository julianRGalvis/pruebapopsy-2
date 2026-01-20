import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { LoginService } from './login.services';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './login.html',
})
export class Login implements OnInit {
  loginForm: FormGroup;

  constructor(private form: FormBuilder, private loginServices: LoginService) {
    this.loginForm = this.form.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.pattern(/[A-Z]/)]],
    });
  }

  ngOnInit(): void {}

  validar() {
    if (this.loginForm.invalid) {
      Swal.fire({
        icon: 'warning',
        title: 'Error',
        text: 'Debe diligenciar todos los datos',
        confirmButtonText: 'OK',
      });
      return;
    }

    Swal.fire({
      title: 'Validando...',
      text: 'Espere por favor',
      allowOutsideClick: false,
      allowEscapeKey: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
    this.loginServices.validar(this.loginForm.value).subscribe({
      next: (resp) => {
        Swal.fire({
          icon: 'success',
          title: 'Bienvenido',
          text: `Hola!, ${resp.email} `,
          confirmButtonText: 'OK',
        });
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: err.message,
          confirmButtonText: 'OK',
        });
      },
    });
  }
}
