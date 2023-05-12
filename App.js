
import React from 'react';
import { ContProvider } from './Context/Contexto';
import { Root } from './Root';

export default function App() {
  // let {modal} = useContext(Contexto)
  return (
    <ContProvider>
      <Root/>
   </ContProvider>
  );
}

