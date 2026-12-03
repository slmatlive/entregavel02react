# Oficina de componentes

**Entregável 2 · Semana 09 · Design system com Tailwind CSS**

Um formulário de inscrição em uma roda de leitura demonstra os estados e variações de uma pequena biblioteca visual.

## Tecnologias

React 19, JavaScript com JSX, Vite 8, Tailwind CSS 4 com PostCSS e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- `src/components/` contém `Card`, `Button`, `Badge`, `Input` e `Alert`. O cartão preserva as props `titulo`, `categoria` e `descricao` e passa a usar utilitários Tailwind.
- `Button` aceita `primary` e `danger`. `Badge` aceita `neutral` e `success`. `Input` recebe rótulo, identificador e estado inválido.
- `Alert` aceita `success`, `error` e `warning`. Os mapas de variantes contêm nomes completos de classes para que o Tailwind encontre todas as cores no build.
- `tailwind.config.js` declara `content` para `src` e `index.html`. O CSS carrega essa configuração com `@config`, e `main.jsx` importa o CSS.

## Roteiro de verificação

Abra o formulário para ver o aviso amarelo. Confirme com o campo vazio para ver o erro em vermelho. Escreva um nome e confirme para ver o aviso verde e o badge atualizado. Cancele a inscrição para voltar ao estado inicial.

## Reflexão

**Quais são as vantagens e desvantagens do Tailwind na componentização do React?**

Os utilitários tornam o espaçamento, as cores e os estados visíveis no próprio componente. Uma mudança no `Button` se aplica a todos os lugares que usam esse botão. O mapa de variantes também permite trocar a aparência por uma prop e manter as regras de cor centralizadas.

Em contrapartida, elementos complexos acumulam muitas classes no JSX. Se os padrões forem copiados em vez de reutilizados, a manutenção se torna trabalhosa. CSS tradicional oferece seletores e arquivos próprios para organizar regras extensas, mas exige conciliar nomes, escopo e precedência. Aqui o Tailwind funciona bem porque o conjunto de componentes e variantes é pequeno.
