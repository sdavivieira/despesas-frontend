import styled from 'styled-components';

interface InputProps {
  width?: string; // recebe largura opcional
}

const Input = styled.input<InputProps>`
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  width: ${({ width }) => width || '100%'};
  margin-bottom: 12px;
  font-size: 1rem;
`;

export default Input;
