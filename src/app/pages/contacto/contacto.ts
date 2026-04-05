import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contacto {
  private fb = inject(FormBuilder);

  sent = signal(false);

  channels = signal<
    {
      title: string;
      value: string;
      href: string | null;
      hint: string;
      icon: 'mail' | 'phone' | 'map';
    }[]
  >([
    {
      title: 'Correo',
      value: 'hola@javaforge.consulting',
      href: 'mailto:hola@javaforge.consulting',
      hint: 'Respuesta en 1 día hábil',
      icon: 'mail',
    },
    {
      title: 'Teléfono',
      value: '+593 4 123 4567',
      href: 'tel:+59341234567',
      hint: 'Lun–Vie 9:00–18:00',
      icon: 'phone',
    },
    {
      title: 'Oficina',
      value: 'Guayaquil, Ecuador',
      href: null,
      hint: 'Citas previas',
      icon: 'map',
    },
  ]);

  form = this.fb.nonNullable.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    empresa: [''],
    mensaje: ['', [Validators.required, Validators.minLength(20)]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent.set(true);
  }

  reset(): void {
    this.form.reset();
    this.sent.set(false);
  }
}
