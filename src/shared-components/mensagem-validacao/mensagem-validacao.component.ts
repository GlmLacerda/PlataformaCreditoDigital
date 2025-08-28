import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subscription } from 'rxjs';

@Component({
  selector: 'mensagem-validacao',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './mensagem-validacao.component.html',
  styleUrl: './mensagem-validacao.component.scss'
})
export class MensagemValidacaoComponent implements AfterViewInit, OnDestroy {


  mostrarMensagem?= false;
  @Input({ required: true }) control?: FormControl;
  @Input({ required: true }) mensagemValidacao?: string;
  valueChanges$?: Subscription;

  ngAfterViewInit(): void {
    this.valueChanges$ = this.control
      ?.valueChanges
      .subscribe({
        next: () => this.atualizarStatus()
      })
  }

  ngOnDestroy(): void {
    this.valueChanges$?.unsubscribe()
  }

  atualizarStatus(): void {
    this.mostrarMensagem = (!this.control?.valid && this.control?.touched)
  }

}
