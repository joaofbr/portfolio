# Portfólio

Site pessoal em React, publicado em https://joaofbr.github.io/portfolio/

## Rodando

```bash
npm install
npm run dev
```

Build de produção em `npm run build`. Para testar o build com o mesmo caminho do GitHub Pages: `npx vite preview --base /portfolio/`.

## Páginas

| Rota | Arquivo |
|---|---|
| `/` | `src/pages/Home.jsx`: apresentação curta e os projetos pessoais |
| `/projetos` | `src/pages/Projects.jsx`: todos os projetos, incluindo o do trabalho |
| `/projetos/:slug` | `src/pages/Project.jsx`: uma página por projeto, com prints e detalhes |
| `/sobre` | `src/pages/About.jsx` |
| `/contato` | `src/pages/Contact.jsx` |

As rotas ficam em `src/App.jsx`. A navegação usa um roteador próprio e pequeno (`src/lib/router.jsx`, com a History API), sem dependência extra. Ele respeita o `base` do Vite, então os links saem com `/portfolio/` no build. No GitHub Pages, o workflow copia o `index.html` para `404.html`, o que faz um link direto como `/portfolio/projetos/poupi` abrir a página certa.

## Onde mexer

Todo o texto fica em `src/data/site.js`: o topo da página inicial, os projetos, o Sobre e o Contato. Textos com link interno são listas de pedaços, por exemplo `['Fora do trabalho, construo ', { text: 'projetos próprios', to: '/projetos' }, '.']`.

Para adicionar um projeto, inclua um item em `projects` com `slug`, `title`, `color` (fundo do card), `summary`, `description`, `points`, `tech`, `links` e `gallery`. Projetos com `personal: true` aparecem na página inicial. A primeira imagem da `gallery` vira a capa do card. Cada imagem leva `width` e `height` reais, para a página não pular quando ela carrega. Sem imagens, o card mostra a silhueta de um celular.

Os desenhos são SVG feitos à mão:
- `src/components/StackArt.jsx` é a ilustração "do banco à tela" no início. Os pontos laranja correndo pelos fios somem para quem pediu menos movimento no sistema.
- `src/components/CardMotif.jsx` tem o desenho de fundo de cada card, indexado pelo `slug` do projeto. Projeto sem entrada ali fica sem desenho. O movimento de cada um ao passar o mouse fica em `src/styles/cards.css`.

As fotos ficam em `src/assets/photos/`. O `avatar.jpg` é um recorte de 192 px da foto original, focado no rosto.

Cores, fontes e tamanhos ficam em `src/styles/tokens.css`. O site abre no tema escuro e o botão do menu troca para o claro. A escolha fica salva no navegador, e o script no `index.html` aplica o tema antes da página aparecer, para não piscar.

## Deploy

O push na `main` dispara o workflow em `.github/workflows/deploy.yml`. Nas configurações do repositório, `Pages` → `Source` precisa estar em `GitHub Actions`.

O `base` do Vite está fixo em `/portfolio/` só no build. Se o repositório mudar de nome, ajuste em `vite.config.js`.

## Notas

Motion é usado só no menu mobile e no lightbox, via `LazyMotion` com o conjunto `domAnimation`. O modo `strict` faz `motion.*` lançar erro se algum componente usar recurso fora desse conjunto.
