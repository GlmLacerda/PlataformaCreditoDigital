import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Produto } from '../../models/produto';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private lista_produtos = new BehaviorSubject<Produto[]>([]);
  // private lista_produtos = new BehaviorSubject<Produto[]>(PRODUTOS);

  constructor() { }

  get():Observable<Produto[]>{
    return of(this.lista_produtos.value)
  }

  post(produto:Produto):Observable<Produto>{
    if(this.produtoJaCadastrado(produto)){
      throw new Error("Produto já cadastrado.");
    }else {
      produto.id = this.lista_produtos.value.length + 1;
      this.lista_produtos.next(
        [
          ...this.lista_produtos.value,
          produto
        ]
      )
      return of(produto);
    }
  }

  produtoJaCadastrado(produto:Produto):boolean{
    return this.lista_produtos.value.some(p => p.nome?.toUpperCase() === produto.nome?.toUpperCase())
  }

}

const PRODUTOS:Produto[] = [
  {
    id:1,
    nome:'BCD Veículos',
    prazo_maximo:120,
    taxa_anual:8.33    
  },
  {
    id:2,
    nome:'Crédito Direto CAIXA',
    prazo_maximo: 72,
    taxa_anual:9.21
  }
]