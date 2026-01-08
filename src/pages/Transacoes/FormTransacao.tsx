import React, { useState } from 'react';
import Input from '../../components/Input';
import ActionButton from '../../components/ActionButton';
import { Pessoa } from '../../types/pessoa';
import { Categoria } from '../../types/categoria';
import { TipoTransacao } from '../../Enum/enums';
import Select from '../../components/Select';

interface FormTransacaoProps {
  pessoas: Pessoa[];
  categorias: Categoria[];
  Salvar: (data: {
    descricao: string;
    valor: number;
    tipoTransacao: TipoTransacao;
    pessoaId: number;
    categoriaId: number;
  }) => void;
  Cancelar: () => void;
}

const FormTransacao: React.FC<FormTransacaoProps> = ({
  pessoas,
  categorias,
  Salvar,
  Cancelar
}) => {
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipoTransacao, setTipoTransacao] = useState<TipoTransacao>(
    TipoTransacao.Despesa
  );
  const [pessoaId, setPessoaId] = useState<number>(0);
  const [categoriaId, setCategoriaId] = useState<number>(0);

  /**
   * Converte e valida os dados antes de enviar.
   * O back-end continua responsável pelas regras de negócio.
   */
  const validaSalvar = () => {
    if (!descricao.trim()) {
      alert('Descrição obrigatória');
      return;
    }

    const valorNumerico = Number(valor);
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      alert('Valor inválido');
      return;
    }

    if (!pessoaId || !categoriaId) {
      alert('Pessoa e Categoria são obrigatórias');
      return;
    }

    Salvar({
      descricao,
      valor: valorNumerico,
      tipoTransacao,
      pessoaId,
      categoriaId
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Input
        placeholder="Descrição"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
        width='270px'
     />

      <Input
        placeholder="Valor"
        type="number"
        value={valor}
        onChange={e => setValor(e.target.value)}
        width='270px'
      />

      <Select
        value={tipoTransacao}
        onChange={val => setTipoTransacao(Number(val) as TipoTransacao)}
        options={[
          { id: TipoTransacao.Despesa, label: 'Despesa' },
          { id: TipoTransacao.Receita, label: 'Receita' }
        ]}
        placeholder="Selecione o tipo"
      />

      <Select
        value={pessoaId}
        onChange={setPessoaId}
        options={pessoas.map(p => ({ id: p.id, label: p.nome }))}
        placeholder="Selecione a pessoa"
      />

      <Select
        value={categoriaId}
        onChange={setCategoriaId}
        options={categorias.map(c => ({ id: c.id, label: c.descricao }))}
        placeholder="Selecione a categoria"
      />

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <ActionButton color="#ccc" onClick={Cancelar}>
          Cancelar
        </ActionButton>
        <ActionButton color="#2D9F88" onClick={validaSalvar}>
          Salvar
        </ActionButton>
      </div>
    </div>
  );
};

export default FormTransacao;
