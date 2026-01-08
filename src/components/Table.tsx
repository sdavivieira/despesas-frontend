import React, { ReactNode } from 'react';
import styled from 'styled-components';

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 8px;
  border-bottom: 1px solid #ccc;
`;

const Td = styled.td`
  padding: 8px;
  border-bottom: 1px solid #eee;
`;

interface TableProps {
  headers: string[];
  children: ReactNode;
}

const Table: React.FC<TableProps> = ({ headers, children }) => (
  <StyledTable>
    <thead>
      <tr>
        {headers.map((h, i) => <Th key={i}>{h}</Th>)}
      </tr>
    </thead>
    <tbody>
      {children}
    </tbody>
  </StyledTable>
);

export { Table, Td };