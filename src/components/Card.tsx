import styled from 'styled-components';
import React, { ReactNode } from 'react';

interface CardProps { 
  title?: string; 
  children: ReactNode; 
}

const CardContainer = styled.div`
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  padding: 20px;
  border: 2px solid #2D9F88;
`;

const CardTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 12px;
`;

const Card: React.FC<CardProps> = ({ title, children }) => (
  <CardContainer>
    {title && <CardTitle>{title}</CardTitle>}
    {children}
  </CardContainer>
);

export default Card;
