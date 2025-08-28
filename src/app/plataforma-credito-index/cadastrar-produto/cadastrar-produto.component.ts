import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { CardModule } from "primeng/card";
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { ProdutoService } from '../../../services/produto/produto.service';
import { MensagemValidacaoComponent } from '../../../shared-components/mensagem-validacao/mensagem-validacao.component';
import { ToastModule } from 'primeng/toast';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Produto } from '../../../models/produto';

@Component({
  selector: 'cadastrar-produto',
  standalone: true,
  imports: [
    CardModule,
    FormsModule,
    InputTextModule,
    ReactiveFormsModule,
    InputNumberModule,
    CommonModule,
    ButtonModule,
    MensagemValidacaoComponent,
    ToastModule
  ],
  templateUrl: './cadastrar-produto.component.html',
  styleUrl: './cadastrar-produto.component.scss'
})
export class CadastrarProdutoComponent {

  f_builder = inject(FormBuilder);
  produto_service = inject(ProdutoService);
  router = inject(Router);
  messageService = inject(MessageService);

  formulario_produto = this.f_builder.group({
    nome: new FormControl(
      '',
      [
        Validators.minLength(5),
        Validators.required
      ]
    ),
    prazo_maximo: new FormControl(
      null,
      [
        Validators.min(1),
        Validators.required
      ]
    ),
    taxa_anual: new FormControl(
      null,
      [
        Validators.min(0.01),
        Validators.required
      ]
    )
  });

  cadastrarProduto(): void {
    let produto = <Produto>this.formulario_produto.value;
    if (this.produto_service.produtoJaCadastrado(produto)) {
      this.messageService.add({
        life: 5000,
        severity: 'warn',
        detail: 'Esse produto já consta na lista de produtos cadastrados.'
      });
      
    } else {
      this.produto_service.post(produto)
        .subscribe({
          next: p => {
            this.messageService.add({
              life: 3000,
              severity: 'success',
              detail: 'Produto cadastrado com sucesso.',
              
            })

            this.voltar()
          },
          error: err => {
            this.messageService.add({
              life: 3000,
              severity: 'error',
              detail: 'Ocorreu um erro ao cadastrar o produto.'
            })
          }
        })
    }
  }

  voltar(): void {
    this.router.navigate([''])
  }

  onBtnCriarProdutoMouseOver() {
    if (!this.formulario_produto.valid) {
      this.formulario_produto.markAllAsTouched();
      this.formulario_produto.controls.nome.updateValueAndValidity()
      this.formulario_produto.controls.prazo_maximo.updateValueAndValidity()
      this.formulario_produto.controls.taxa_anual.updateValueAndValidity()
    }
  }


}
