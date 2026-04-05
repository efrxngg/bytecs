import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portafolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portafolio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Portafolio {
  projects = signal([
    {
      title: 'Sistema Core Bancario Modernizado',
      desc: 'Migración exitosa de un core monolítico a microservicios altamente disponibles bajo Kubernetes y bases de datos distribuidas.',
      techStack: ['Java 21', 'Spring Boot 3', 'Kafka', 'PostgreSQL', 'Angular'],
    },
    {
      title: 'Plataforma de Pagos Internacional',
      desc: 'Desarrollo de pasarela PCI-DSS compliant para transacciones en tiempo real con latencia inferior a 50ms.',
      techStack: ['Spring WebFlux', 'Redis', 'Angular SSR', 'Docker', 'AWS'],
    },
    {
      title: 'Portal Analítico de Aseguradora',
      desc: 'Dashboard dinámico con rendering optimizado que procesa grandes volúmenes de eventos con arquitectura event-driven.',
      techStack: ['Angular Signals', 'TailwindCSS', 'RxJS', 'Java 17', 'ELK'],
    },
    {
      title: 'Gestor de Contratos Digitales',
      desc: 'Solución corporativa con firma electrónica y flujos de aprobación multinivel diseñada con Domain-Driven Design.',
      techStack: ['Quarkus', 'Temporal', 'Angular', 'MariaDB'],
    },
    {
      title: 'API Gateway Financiero',
      desc: 'Punto de entrada único con rate limiting adaptativo, JWT distribuido y agregación de servicios robusta.',
      techStack: ['Spring Cloud Gateway', 'Oauth2', 'Keycloak', 'Grafana API'],
    },
    {
      title: 'App Móvil para Inversiones',
      desc: 'Aplicación híbrida basada en tecnologías web reusables que permitió reducir el time to market a la mitad.',
      techStack: ['Ionic', 'Angular', 'Spring Boot REST', 'Capacitor'],
    }
  ]);
}
