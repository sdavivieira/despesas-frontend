import React from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';

const SidebarContainer = styled.div`
  width: 220px;
  height: 100vh;
  background-color: #003031;
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 20px;
`;

const SidebarLink = styled(Link)<{active?: boolean}>`
  color: ${({ active }) => active ? '#2D9F88' : '#fff'};
  text-decoration: none;
  margin-bottom: 16px;
  font-weight: bold;
  &:hover { color: #2D9F88; }
`;

const Logo = styled.h1`
  font-size: 1.5rem;
  margin-bottom: 40px;
  color: #2D9F88;
`;

const Sidebar: React.FC = () => {
  const location = useLocation();
  return (
    <SidebarContainer>
      <Logo>Controle Gastos</Logo>
      <SidebarLink to="/dashboard" active={location.pathname === '/dashboard'}>Dashboard</SidebarLink>
      <SidebarLink to="/pessoas" active={location.pathname === '/pessoas'}>Pessoas</SidebarLink>
      <SidebarLink to="/categorias" active={location.pathname === '/categorias'}>Categorias</SidebarLink>
      <SidebarLink to="/transacoes" active={location.pathname === '/transacoes'}>Transações</SidebarLink>
    </SidebarContainer>
  );
};

export default Sidebar;
