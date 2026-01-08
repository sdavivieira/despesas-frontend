import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';
import api from '../../services/api';
import { Categoria } from '../../types/categoria';
import Input from '../../components/Input';
import Modal from '../../components/Modal';
import ActionButton from '../../components/ActionButton';
import FormCategoria from './FormCategoria';
import { Table, Td } from '../../components/Table';
import { FinalidadeCategoriaLabel } from '../../Enum/enumsLabels';
import { toast } from 'react-toastify';

const Container = styled.div`
  padding: 20px;
`;

const TopBar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`;

const Categorias: React.FC = () => {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [filtro, setFiltro] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  /**
   * Carrega a lista de categorias cadastradas.
   * A responsabilidade de validação e regras
   * de negócio permanece no back-end.
   */
  const loadCategorias = async () => {
    try {
      const res = await api.get<Categoria[]>('/categoria');
      setCategorias(res.data);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ??
          'Erro ao carregar categorias'
      );
    }
  };

  useEffect(() => {
    loadCategorias();
  }, []);

  /**
   * Filtro em memória para melhorar a experiência
   * do usuário sem impactar regras de negócio.
   */
  const categoriasFiltradas = useMemo(() => {
    const termo = filtro.toLowerCase();

    return categorias.filter(c =>
      c.descricao.toLowerCase().includes(termo)
    );
  }, [categorias, filtro]);

  return (
    <Container>
      <h2>Categorias</h2>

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

      <Table headers={['Descrição', 'Finalidade']}>
        {categoriasFiltradas.map(c => (
          <tr key={c.id}>
            <Td>{c.descricao}</Td>

            <Td>
              {FinalidadeCategoriaLabel[c.finalidadeCategoria]}
            </Td>
          </tr>
        ))}
      </Table>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <h3>Adicionar Categoria</h3>

          <FormCategoria
            Cancelar={() => setIsModalOpen(false)}
            Salvar={async ({ descricao, finalidadeCategoria }) => {
              try {
                await api.post('/categoria', { descricao, finalidadeCategoria });
                toast.success('Categoria cadastrada com sucesso');
                setIsModalOpen(false);
                loadCategorias();
              } catch (err: any) {
                toast.error(
                  err.response?.data?.message ??
                    'Erro ao cadastrar categoria'
                );
              }
            }}
          />
        </Modal>
      )}
    </Container>
  );
};

export default Categorias;
