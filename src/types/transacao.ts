import { TipoTransacao, FinalidadeCategoria } from '../Enum/enums';

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipoTransacao: TipoTransacao;
  pessoaId: number;
  categoriaId: number;

  pessoa: {
    id: number;
    nome: string;
    idade: number;
  };

  categoria: {
    id: number;
    descricao: string;
    finalidadeCategoria: FinalidadeCategoria;
  };
}
