import React, { useEffect, useMemo, useState, useCallback } from 'react';
import styled from 'styled-components';
import api from '../../services/api';
import { Pessoa } from '../../types/pessoa';
import Input from '../../components/Input';
import Modal from '../../components/Modal';
import FormPessoa from './FormPessoa';
import ActionButton from '../../components/ActionButton';
import { Table, Td } from '../../components/Table';
import { toast } from 'react-toastify';

const Pessoas: React.FC = () => {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [filtro, setFiltro] = useState('');
  const [modalPessoa, setModalPessoa] = useState<Pessoa | null>(null);
  const [isAdicionar, setIsAdicionar] = useState(false);

  /**
   * Carrega a lista de pessoas.
   * Responsável apenas por buscar dados (sem regra de negócio).
   */
  const loadPessoas = useCallback(async () => {
    try {
      const res = await api.get<Pessoa[]>('/pessoa');
      setPessoas(res.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Erro ao carregar pessoas');
    }
  }, []);

  useEffect(() => {
    loadPessoas();
  }, [loadPessoas]);

  /**
   * Remove uma pessoa.
   * O back-end valida a operação; o front apenas exibe feedback visual.
   */
  const deletarPessoa = async (id: number) => {
    if (!window.confirm('Deseja realmente deletar?')) return;

    try {
      await api.delete(`/pessoa/${id}`);
      toast.success('Pessoa removida com sucesso');
      loadPessoas();
    } catch (err: any) {
      toast.error(err.response?.data?.message ?? 'Erro ao deletar pessoa');
    }
  };

  /**
   * Filtro local apenas para UX.
   * Nenhuma regra de negócio aplicada aqui.
   */
  const pessoasFiltradas = useMemo(() => {
    const termo = filtro.toLowerCase();

    return pessoas.filter(p =>
      p.nome.toLowerCase().includes(termo)
    );
  }, [pessoas, filtro]);

  return (
    <Container>
      <h2>Pessoas</h2>

      <TopBar>
        <ActionButton
          color="#2D9F88"
          onClick={() => {
            setModalPessoa(null);
            setIsAdicionar(true);
          }}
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

      <Table headers={['Nome', 'Idade', 'Ações']}>
        {pessoasFiltradas.map(p => (
          <tr key={p.id}>
            <Td>{p.nome}</Td>
            <Td>{p.idade}</Td>
            <Td>
              <ActionButton
                color="#2D9F88"
                onClick={() => {
                  setModalPessoa(p);
                  setIsAdicionar(false);
                }}
              >
                Alterar
              </ActionButton>
              <ActionButton
                color="#EB5757"
                onClick={() => deletarPessoa(p.id)}
              >
                Deletar
              </ActionButton>
            </Td>
          </tr>
        ))}
      </Table>

      {(modalPessoa !== null || isAdicionar) && (
        <Modal
          onClose={() => {
            setModalPessoa(null);
            setIsAdicionar(false);
          }}
        >
          <h3>{isAdicionar ? 'Adicionar Pessoa' : 'Alterar Pessoa'}</h3>

          <FormPessoa
            pessoa={modalPessoa || undefined}
            Cancelar={() => {
              setModalPessoa(null);
              setIsAdicionar(false);
            }}
            Salvar={async ({ nome, idade }) => {
              try {
                if (isAdicionar) {
                  await api.post('/pessoa', { nome, idade });
                  toast.success('Pessoa adicionada com sucesso');
                } else if (modalPessoa) {
                  await api.put(`/pessoa/${modalPessoa.id}`, { nome, idade });
                  toast.success('Pessoa alterada com sucesso');
                }

                setModalPessoa(null);
                setIsAdicionar(false);
                loadPessoas();
              } catch (err: any) {
                toast.error(err.response?.data?.message ?? 'Erro ao salvar pessoa');
              }
            }}
          />
        </Modal>
      )}
    </Container>
  );
};

export default Pessoas;

const Container = styled.div`
  padding: 20px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`;
