import { Routes } from '@angular/router';
import { PlataformaCreditoIndexComponent } from './plataforma-credito-index/plataforma-credito-index.component';

export const routes: Routes = [
    { 
        path: '', component: PlataformaCreditoIndexComponent,
    },
    {
        path:'cadastrar-produto',
        loadComponent: () => import('./plataforma-credito-index/cadastrar-produto/cadastrar-produto.component').then(c => c.CadastrarProdutoComponent)   
    },
    {
        path:'listar-produtos',
        loadComponent: () => import('./plataforma-credito-index/lista-produtos/lista-produtos.component').then(c => c.ListaProdutosComponent)   
    },
    {
        path:'simular-emprestimo/:produto_id',
        
        loadComponent: () => import('./plataforma-credito-index/simular-emprestimo/simular-emprestimo.component').then(c => c.SimularEmprestimoComponent)   
    },
    {
        path:'simular-emprestimo',
        loadComponent: () => import('./plataforma-credito-index/simular-emprestimo/simular-emprestimo.component').then(c => c.SimularEmprestimoComponent)   
    }
];
