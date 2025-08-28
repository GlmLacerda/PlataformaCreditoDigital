import { Produto } from "./produto";
import * as _ from 'lodash';

export class Simulacao {

    taxa_mensal: number = 0;
    taxa_efetiva_mensal?: number;
    valor_total?: number;
    parcelas?: Parcela[];
    valor_parcela?:number;

    constructor(public produto: Produto, public valor_solicitado: number, private prazo: number) {
        this.calcularSimulacao();
    }

    private calcularSimulacao(): void {
        this.taxa_mensal = ((<number>this.produto.taxa_anual / 100) / 12);
        this.parcelas = [];
        this.valor_parcela = (this.valor_solicitado * this.taxa_mensal) / (1 - Math.pow(1 + this.taxa_mensal, -this.prazo));

        let saldoDevedorAtual = this.valor_solicitado;

        for (let i = 1; i <= this.prazo; i++) {
            const jurosDoMes = saldoDevedorAtual * this.taxa_mensal;
            const amortizacao = this.valor_parcela - jurosDoMes;
            const novoSaldoDevedor = saldoDevedorAtual - amortizacao;

            this.parcelas.push({
                sequencial: i,
                juros: jurosDoMes,
                amortizacao,
                saldo: novoSaldoDevedor,
                valor: saldoDevedorAtual
            });
            saldoDevedorAtual = novoSaldoDevedor;
        }

        this.valor_total = this.prazo * this.valor_parcela 
    }

}

export interface Parcela {

    sequencial: number;
    juros: number;
    amortizacao: number;
    saldo: number;
    valor: number;

}