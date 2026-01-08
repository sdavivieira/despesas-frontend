import { TipoTransacao, FinalidadeCategoria } from './enums';

export const TipoTransacaoLabel: Record<TipoTransacao, string> = {
  [TipoTransacao.Despesa]: 'Despesa',
  [TipoTransacao.Receita]: 'Receita',
};

export const FinalidadeCategoriaLabel: Record<FinalidadeCategoria, string> = {
  [FinalidadeCategoria.Despesa]: 'Despesa',
  [FinalidadeCategoria.Receita]: 'Receita',
  [FinalidadeCategoria.Ambas]: 'Ambas',
};
