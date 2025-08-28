import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { ProdutoService } from '../../../services/produto/produto.service';
import { Router } from '@angular/router';
import { Produto } from '../../../models/produto';
import { take } from 'rxjs';
import { Simulacao } from '../../../models/simulacao';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { SliderModule } from 'primeng/slider';
import { InputNumberModule } from 'primeng/inputnumber';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'simular-emprestimo',
  standalone: true,
  imports: [
    CardModule,
    FormsModule,
    ButtonModule,
    ReactiveFormsModule,
    DropdownModule,
    SliderModule,
    InputNumberModule,
    CommonModule,
    TableModule
  ],
  templateUrl: './simular-emprestimo.component.html',
  styleUrl: './simular-emprestimo.component.scss'
})
export class SimularEmprestimoComponent implements OnInit {

  @Input() produto_id!: number; // 'id' matches the route parameter name

  simulacao?: Simulacao;
  etapa: 1 | 2 = 1;
  produtos_disponiveis?: Produto[];
  prazos_disponiveis?: any[];
  produto_selecionado?: Produto;
  f_builder = inject(FormBuilder);
  produto_service = inject(ProdutoService);
  router = inject(Router);

  formulario_simulacao = this.f_builder.group({
    produto: new FormControl(this.produto_id, [Validators.required, Validators.min(1)]),
    valor: new FormControl(null, [Validators.min(0.01), Validators.required]),
    prazo: new FormControl(null, [Validators.required])
  });;

  ngOnInit(): void {
    this.produto_service.get()
      .pipe(take(1))
      .subscribe({
        next: ps => {
          this.produtos_disponiveis = ps;
          this.produto_selecionado = ps.find(c => c.id?.toString() === this.produto_id.toString());
          this.formulario_simulacao.patchValue({produto: this.produto_selecionado?.id});
          this.onProdutoSelect()
        }
      })
  }

  simular(): void {
    this.simulacao = new Simulacao(
      <Produto>this.produto_selecionado,
      this.formulario_simulacao.value.valor ?? 0,
      this.formulario_simulacao.value.prazo ?? 0
    )

    this.etapa = 2
  }

  voltar() {
    this.router.navigate([''])
  }

  cadastrarProduto(){
    this.router.navigate(['cadastrar-produto'])
  }

  onProdutoSelect(): void {
    this.produto_selecionado = this.produtos_disponiveis?.find(c => c.id === this.formulario_simulacao.value.produto);
    this.prazos_disponiveis = Array.from({ length: <number>this.produto_selecionado?.prazo_maximo }, (_, i) => i + 1)
      .map(i => {
        return {
          value: i,
          label: `${i} ${i == 1 ? 'mês' : 'meses'}`
        }
      })
  }

}
