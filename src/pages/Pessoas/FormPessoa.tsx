import React, { useState, useEffect } from 'react';
import Input from '../../components/Input';
import styled from 'styled-components';
import { Pessoa } from '../../types/pessoa';
import Button from '../../components/Button';
import { toast } from 'react-toastify';


interface FormPessoaProps {
    pessoa?: Pessoa; 
    Cancelar: () => void;
    Salvar: (data: { nome: string; idade: number }) => void;
}

const FormPessoa: React.FC<FormPessoaProps> = ({ pessoa, Cancelar, Salvar }) => {
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState<number>(0);

  useEffect(() => {
      if (pessoa) {
          setNome(pessoa.nome);
          setIdade(pessoa.idade);
        } else {
            setNome('');
      setIdade(0);
    }
  }, [pessoa]);
  
  const validaSalvar = () => {
      if (!nome) return toast.error('Nome obrigatório');
      if (idade <= 0) return toast.error('Idade inválida');
      Salvar({ nome, idade });
    };
    
    return (
       <div>
      <Input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} width="250px" />
        <text>Idade</text>
      <Input type="number" placeholder="Idade" value={idade} onChange={e => setIdade(Number(e.target.value))}  width="250px" />
      <ButtonContainer>
        <Button onClick={Cancelar} color="#ccc">Cancelar</Button>
        <Button onClick={validaSalvar} color="#2D9F88">Salvar</Button>
      </ButtonContainer>
    </div>
  );
};

export default FormPessoa;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;