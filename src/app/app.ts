import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  // Signals para manejar data reactiva
  clientLogos = signal([
    'Oracle', 'Santander', 'Red Hat', 'IBM', 'Logitech', 'Intel', 'Cloudflare'
  ]);

  services = signal([
    {
      title: 'Spring Boot Expert',
      desc: 'Desarrollo de APIs REST y GraphQL con seguridad JWT, JPA/Hibernate y optimización de rendimiento en Java 17+.'
    },
    {
      title: 'Angular Enterprise',
      desc: 'Interfaces dinámicas con Signals, State Management avanzado y optimización de renderizado OnPush.'
    },
    {
      title: 'Cloud & Kubernetes',
      desc: 'Despliegues contenerizados, orquestación con K8s y estrategias de CI/CD para entornos de alta disponibilidad.'
    }
  ]);
}