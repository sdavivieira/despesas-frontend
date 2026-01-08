import styled from 'styled-components';

interface Props {
  color?: string;
}

const ActionButton = styled.button<Props>`
  padding: 6px 12px;
  margin-right: 6px;
  border: none;
  border-radius: 6px;
  background-color: ${({ color }) => color || '#2D9F88'};
  color: #fff;
  font-weight: bold;
  cursor: pointer;
  &:hover { opacity: 0.8; }
`;

export default ActionButton;