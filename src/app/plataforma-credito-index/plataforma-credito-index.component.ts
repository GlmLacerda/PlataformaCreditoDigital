import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'plataforma-credito-index',
  standalone: true,
  imports: [
    CardModule
  ],
  templateUrl: './plataforma-credito-index.component.html',
  styleUrl: './plataforma-credito-index.component.scss'
})
export class PlataformaCreditoIndexComponent {

  router = inject(Router);

  goTo = (destino = '') => this.router.navigate([destino]);


}
