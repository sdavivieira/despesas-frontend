import React, { useState } from 'react';
import Input from '../../components/Input';
import ActionButton from '../../components/ActionButton';
import { FinalidadeCategoria } from '../../Enum/enums';
import { toast } from 'react-toastify';
import Select from '../../components/Select';

interface FormCategoriaProps {
  /**
   * Dispara o cadastro da categoria.
   * A responsabilidade de persistência e regras
   * de negócio permanece no back-end.
   */
  Salvar: (data: {
    descricao: string;
    finalidadeCategoria: FinalidadeCategoria;
  }) => Promise<void>;

  /** Fecha o modal sem salvar */
  Cancelar: () => void;
}

const FormCategoria: React.FC<FormCategoriaProps> = ({
  Salvar,
  Cancelar
}) => {
  const [descricao, setDescricao] = useState('');
  const [finalidadeCategoria, setFinalidadeCategoria] =
    useState<FinalidadeCategoria>(FinalidadeCategoria.Despesa);

  /**
   * Valida dados mínimos antes de enviar.
   * Evita chamadas desnecessárias ao backend.
   */
  const ValidaSalvar = async () => {
    if (!descricao.trim()) {
      toast.warning('Descrição obrigatória.');
      return;
    }

    try {
      await Salvar({
        descricao,
        finalidadeCategoria
      });
    } catch {
      toast.error('Erro ao salvar categoria');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Input
        placeholder="Descrição"
        value={descricao}
        onChange={e => setDescricao(e.target.value)}
        width="270px"
      />

     <Select<FinalidadeCategoria>
      value={finalidadeCategoria}
      onChange={val => setFinalidadeCategoria(val)}
      options={[
        { id: FinalidadeCategoria.Despesa, label: 'Despesa' },
        { id: FinalidadeCategoria.Receita, label: 'Receita' },
        { id: FinalidadeCategoria.Ambas, label: 'Ambas' }
      ]}
      placeholder="Selecione a finalidade"
    />

      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 10
        }}
      >
        <ActionButton color="#ccc" onClick={Cancelar}>
          Cancelar
        </ActionButton>

        <ActionButton color="#2D9F88" onClick={ValidaSalvar}>
          Salvar
        </ActionButton>
      </div>
    </div>
  );
};

export default FormCategoria;
