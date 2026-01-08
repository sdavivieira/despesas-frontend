import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import api from '../../services/api';
import { Pessoa } from '../../types/pessoa';
import { Categoria } from '../../types/categoria';
import { Transacao } from '../../types/transacao';
import Input from '../../components/Input';
import Modal from '../../components/Modal';
import ActionButton from '../../components/ActionButton';
import { Table, Td } from '../../components/Table';
import FormTransacao from './FormTransacao';
import { toast } from 'react-toastify';
import {
  TipoTransacaoLabel,
  FinalidadeCategoriaLabel
} from '../../Enum/enumsLabels';
import { ErrorMessage } from '../../util/ErrorMessage';

const Container = styled.div`
  padding: 20px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`;

const Transacoes: React.FC = () => {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [filtro, setFiltro] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Carrega todos os dados necessários para a tela.
   * A regra de negócio fica no back-end;
   * aqui apenas orquestramos as chamadas.
   */
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const [pessoasRes, categoriasRes, transacoesRes] = await Promise.all([
        api.get('/pessoa'),
        api.get('/categoria'),
        api.get('/transacao')
      ]);

      setPessoas(pessoasRes.data);
      setCategorias(categoriasRes.data);
      setTransacoes(transacoesRes.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Erro ao carregar dados');
    }
  }

  /**
   * Filtro local para melhorar a experiência do usuário.
   * Não interfere em regras de negócio.
   */
  const transacoesFiltradas = useMemo(() => {
    const termo = filtro.toLowerCase();

    return transacoes.filter(t =>
      t.descricao.toLowerCase().includes(termo)
    );
  }, [transacoes, filtro]);

  return (
    <Container>
      <h2>Transações</h2>

      <TopBar>
        <ActionButton
          color="#2D9F88"
          onClick={() => setIsModalOpen(true)}
        >
          Adicionar
        </ActionButton>

      </TopBar>
        <Input
          placeholder="Pesquisar..."
          value={filtro}
          onChange={e => setFiltro(e.target.value)}
          width="250px"
        />

      <Table headers={['Descrição', 'Pessoa', 'Valor', 'Tipo', 'Categoria']}>
        {transacoesFiltradas.map(t => (
          <tr key={t.id}>
            <Td>{t.descricao}</Td>
            <Td>{t.pessoa.nome}</Td>
            <Td>R$ {t.valor.toFixed(2)}</Td>

            <Td>{TipoTransacaoLabel[t.tipoTransacao]}</Td>

            <Td>
              {FinalidadeCategoriaLabel[t.categoria.finalidadeCategoria]}
            </Td>
          </tr>
        ))}
      </Table>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <h3>Adicionar Transação</h3>

          <FormTransacao
            pessoas={pessoas}
            categorias={categorias}
            Cancelar={() => setIsModalOpen(false)}
            Salvar={async data => {
            try {
              await api.post('/transacao', data);
              toast.success('Transação adicionada com sucesso');
              setIsModalOpen(false);
              loadData();
            } catch (err: any) {
              console.error('Erro ao salvar transação:', err.response?.data);
              toast.error(ErrorMessage(err));
            }
          }}

          />
        </Modal>
      )}
    </Container>
  );
};

export default Transacoes;
