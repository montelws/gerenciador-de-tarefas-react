# Gerenciador de Tarefas – React

Projeto desenvolvido utilizando **React e Vite** como atividade prática de gerenciamento de estados, comunicação entre componentes e utilização do Hook `useEffect`.

## Sobre o projeto

O Gerenciador de Tarefas é uma aplicação que permite adicionar, visualizar, concluir e excluir tarefas. O projeto também possui um cronômetro que contabiliza o tempo de permanência na página.

## Funcionalidades

- Adicionar novas tarefas.
- Visualizar tarefas cadastradas.
- Marcar tarefas como concluídas.
- Desfazer a conclusão de uma tarefa.
- Excluir tarefas.
- Contabilizar tarefas pendentes.
- Atualizar automaticamente o título da página conforme a quantidade de tarefas pendentes.
- Cronometrar o tempo de permanência na página.

## Tecnologias utilizadas

- React
- JavaScript
- HTML
- CSS
- Vite
- Git e GitHub

## Estrutura do projeto

```text
src/
├── components/
│   ├── Formulario.jsx
│   ├── Lista.jsx
│   └── Cronometro.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Como executar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/montelws/gerenciador-de-tarefas-react.git
```

2. Entre na pasta:

```bash
cd gerenciador-de-tarefas-react
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor:

```bash
npm run dev
```

5. Acesse o endereço indicado no terminal, normalmente `http://localhost:5173`.

## Conceitos aprendidos

### 1. O que acontece se o array de dependências do useEffect for omitido?

Quando o array de dependências é omitido, o `useEffect` é executado após cada renderização do componente. Isso pode causar execuções desnecessárias e problemas de desempenho, dependendo da lógica utilizada.

### 2. Como funciona o compartilhamento de estado (Lifting State Up)?

O Lifting State Up consiste em elevar o estado de um componente filho para um componente pai, permitindo que diferentes componentes compartilhem e utilizem os mesmos dados.

Neste projeto, o componente `App` controla o estado das tarefas e compartilha essas informações com os componentes `Formulario` e `Lista` por meio de props. Dessa forma, o formulário consegue adicionar tarefas e a lista consegue exibir e manipular os dados.

## Uso do useEffect

O projeto utiliza o `useEffect` em duas situações:

- Atualização do título da aba do navegador conforme a quantidade de tarefas pendentes.
- Controle do cronômetro com `setInterval`, utilizando `clearInterval` para limpar o intervalo quando o componente é desmontado.

## Autor

Desenvolvido por **Matheus** – Estudante de Engenharia de Computação.

[GitHub – montelws](https://github.com/montelws)
