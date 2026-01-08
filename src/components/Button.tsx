import styled from 'styled-components';

interface ButtonProps { variant?: 'primary' | 'secondary'; }

const Button = styled.button<ButtonProps>`
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  color: #fff;
  background-color: ${({ variant }) => variant === 'secondary' ? '#005758' : '#2D9F88'};
  &:hover { opacity: 0.9; }
`;

export default Button;
