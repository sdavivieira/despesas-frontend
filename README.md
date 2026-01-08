Despesas Frontend
Projeto frontend desenvolvido em React e TypeScript, consumindo a API Despesas para gerenciamento de pessoas, categorias e transações financeiras.
Tecnologias Utilizadas
•	React
•	TypeScript
•	Styled-components
•	Axios
•	React Router DOM
•	React Toastify
Pré-requisitos
•	Node.js versão 18 ou superior
•	NPM ou Yarn
•	API do projeto em execução (http://localhost:5234/api)
Como Executar
1.	Acesse a pasta do frontend:
cd frontend
2.	Instale as dependências:
npm install
# ou
yarn install
3.	Inicie a aplicação:
npm start
# ou
yarn start
A aplicação ficará disponível em http://localhost:3000.
________________________________________
Funcionalidades
Cadastro de Pessoas
•	Criação, alteração, listagem e exclusão de pessoas
•	Busca em tempo real por nome
•	Exclusão de uma pessoa remove suas transações no backend
Cadastro de Categorias
•	Criação e listagem de categorias
•	Busca em tempo real por descrição
•	Finalidade definida como despesa, receita ou ambas
Cadastro de Transações
•	Criação e listagem de transações
•	Restrições aplicadas conforme regras do backend:
o	Pessoas menores de 18 anos não podem registrar receitas
o	Categorias devem ser compatíveis com o tipo da transação
•	Filtro por descrição
Dashboard
•	Totais por pessoa: receitas, despesas e saldo individual
•	Totais gerais consolidados

