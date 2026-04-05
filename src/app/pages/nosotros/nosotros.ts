import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nosotros {
  values = signal([
    {
      icon: '01',
      title: 'Excelencia técnica',
      desc: 'Revisiones de arquitectura, pruebas automatizadas y métricas claras de calidad.',
    },
    {
      icon: '02',
      title: 'Transparencia',
      desc: 'Comunicación honesta sobre riesgos, plazos y trade-offs en cada decisión.',
    },
    {
      icon: '03',
      title: 'Seguridad primero',
      desc: 'Threat modeling, hardening y prácticas alineadas a entornos regulados.',
    },
    {
      icon: '04',
      title: 'Transferencia',
      desc: 'Documentación viva y pairing para que tu equipo sea autónomo a medio plazo.',
    },
  ]);

  steps = signal([
    {
      n: '1',
      title: 'Descubrimiento',
      text: 'Entendemos dominio, restricciones y el estado real de tu stack y equipos.',
    },
    {
      n: '2',
      title: 'Diseño y plan',
      text: 'Propuesta técnica priorizada: quick wins, roadmap y criterios de éxito medibles.',
    },
    {
      n: '3',
      title: 'Entrega iterativa',
      text: 'Implementación con CI/CD, observabilidad y validación continua en staging y producción.',
    },
  ]);
}
