export interface TotaisPorPessoa {
  pessoaId: number;
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface TotaisGerais {
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}
export interface TotaisResponse {
  itens: TotaisPorPessoa[];
  totaisGerais: TotaisGerais;
}
