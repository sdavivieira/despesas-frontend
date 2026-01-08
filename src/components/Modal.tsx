import React, { ReactNode } from 'react';
import styled from 'styled-components';

const ModalBackground = styled.div`
  position: fixed; top:0; left:0; width:100%; height:100%;
  background: rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center;
`;

const ModalContainer = styled.div`
  background:#fff; padding:20px; border-radius:12px; width:300px;
  display:flex; flex-direction:column; gap:10px;
`;

interface ModalProps {
  children: ReactNode;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ children, onClose }) => (
  <ModalBackground onClick={onClose}>
    <ModalContainer onClick={e => e.stopPropagation()}>
      {children}
    </ModalContainer>
  </ModalBackground>
);

export default Modal;
