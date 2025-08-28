import { Component, inject } from '@angular/core';
import { ProdutoService } from '../../../services/produto/produto.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'lista-produtos',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule
  ],
  templateUrl: './lista-produtos.component.html',
  styleUrl: './lista-produtos.component.scss'
})
export class ListaProdutosComponent {

  produtos_service = inject(ProdutoService);
  lista_produtos$ = this.produtos_service.get();
  router = inject(Router);

  cadastrarProduto():void{
    this.router.navigate(['cadastrar-produto'])
  }

  voltar(): void {
    this.router.navigate([''])
  }

  simular(produtoId:number):void{
    this.router.navigate([`simular-emprestimo/${produtoId}`])
  }


}
