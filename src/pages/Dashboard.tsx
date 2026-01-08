import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Card from '../components/Card';
import api from '../services/api';
import { TotaisGerais, TotaisPorPessoa, TotaisResponse } from '../types/totais';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px;
`;

const Dashboard: React.FC = () => {
  const [totais, setTotais] = useState<TotaisResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  /**
   * Busca os totais consolidados por pessoa e os totais gerais.
   * Os cálculos são realizados exclusivamente no back-end,
   * mantendo o front-end apenas como camada de visualização.
   */
  useEffect(() => {
    async function loadData() {
      try {
        const response = await api.get<TotaisResponse>('/Pessoa/Totais');
        setTotais(response.data);
      } catch {
        setErro('Erro ao carregar os totais.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Carregando...</p>;
  if (erro) return <p style={{ padding: 20 }}>{erro}</p>;
  if (!totais) return null;

  return (
    <>
      <h2 style={{ padding: 20 }}>Dashboard – Totais por Pessoa</h2>

      <Grid>
        {totais.itens.map(p => (
          <Card key={p.pessoaId} title={p.nome}>
            <p>Receita: R$ {p.totalReceitas.toFixed(2)}</p>
            <p>Despesa: R$ {p.totalDespesas.toFixed(2)}</p>
            <p>Saldo: R$ {p.saldo.toFixed(2)}</p>
          </Card>
        ))}

        <Card title="Totais Gerais">
          <p>Total Receita: R$ {totais.totaisGerais.totalReceitas.toFixed(2)}</p>
          <p>Total Despesa: R$ {totais.totaisGerais.totalDespesas.toFixed(2)}</p>
          <p>Saldo Líquido: R$ {totais.totaisGerais.saldo.toFixed(2)}</p>
        </Card>
      </Grid>
    </>
  );
};

export default Dashboard;
