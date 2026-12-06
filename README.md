# Minha Primeira Aplicação React

Aplicação criada com Vite e React para praticar JSX, componentes funcionais e props.

## Como executar

```bash
npm install
npm run dev
```

## Componentes

- `App` (`src/App.jsx`): monta a página.
- `Header`: título.
- `Card`: recebe `titulo` e `descricao` via props.
- `Lista`: recebe um array de strings e renderiza uma `<ul>`.
- `Footer`: rodapé.

## Reflexão

### Qual a diferença entre a abordagem imperativa e a declarativa?

Na abordagem imperativa (JavaScript puro), descrevemos **como** fazer cada passo: buscar o elemento, criar outro, alterar o texto e inseri-lo no DOM. Quando os dados mudam, nós mesmos precisamos atualizar a tela.

Na abordagem declarativa (React), descrevemos **o que** a tela deve mostrar para determinados dados. Quando o estado ou as props mudam, o React calcula e aplica as alterações no DOM.

```js
// Imperativa
const li = document.createElement('li')
li.textContent = 'JSX'
document.querySelector('ul').appendChild(li)
```

```jsx
// Declarativa
<ul>{itens.map((item) => <li key={item}>{item}</li>)}</ul>
```

### Por que o Virtual DOM otimiza a performance?

O Virtual DOM é uma representação da interface em objetos JavaScript, mantida na memória. A cada atualização, o React gera uma nova representação, compara com a anterior (reconciliação) e altera no DOM real apenas o que mudou.

Isso economiza porque mexer no DOM real pode obrigar o navegador a recalcular estilos e layout e redesenhar a tela. A prop `key` ajuda o React a reconhecer cada item de uma lista entre uma renderização e outra.

O Virtual DOM não é sempre mais rápido que uma manipulação manual bem otimizada, pois a comparação também tem custo. Sua vantagem é oferecer bom desempenho sem que o programador precise controlar cada atualização.
