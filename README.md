# Portfólio de Keven Souza

Site pessoal de apresentação profissional, usado em candidaturas, LinkedIn,
GitHub e currículo.

Publicado em **https://kevensouza.vercel.app**

## Stack

HTML, CSS e JavaScript puro. Sem framework, sem dependência e sem passo de
build: o que está na pasta é exatamente o que vai para o ar.

| Arquivo | Papel |
|---|---|
| `index.html` | todo o conteúdo, em português |
| `css/styles.css` | toda a aparência, em blocos comentados |
| `js/main.js` | tradução, linha do tempo, regra das parcelas, fundo e tema |

Tipografia Host Grotesk e IBM Plex Mono, servidas pelo Google Fonts, com
fallback do sistema.

## Estrutura

```
keven-portfolio/
├── index.html
├── css/styles.css
├── js/main.js
├── assets/
│   ├── Keven-Souza-CV*.pdf     currículo em português, inglês e espanhol
│   ├── images/og-portfolio.png imagem que aparece ao compartilhar o link
│   ├── icons/                  ícone da aba e do celular
│   └── site/                   telas, vídeo e fotos usadas na página
└── README.md
```

## Seções

Abertura, Trajetória, Painel Jurídico, Loja de motopeças, Radar Studio, primeiro
projeto e Contato.

As telas dos produtos usam nomes e números fictícios. Dois projetos têm um
repositório público que explica como foram feitos:

- https://github.com/kevensouza-dev/portfolio-loja-motopecas
- https://github.com/kevensouza-dev/painel-juridico-showcase

## Manutenção

**Textos.** O português fica no `index.html`. Inglês e espanhol ficam no
dicionário `TR`, no começo do `js/main.js`: a chave é o texto em português, igual
ao da página. Mudou uma frase na página, mude a chave também, senão ela deixa de
ser traduzida. A comparação ignora espaços repetidos, o espaço fixo e o `&#8288;` que segura
a quebra de "Front-end": na chave, use espaço comum.

**Linha do tempo.** Cada fase é um `<li>` em `.fs`, com o texto e um desenho (SVG ou
HTML). Duração, anos, posição na barra e destino do clique ficam em `PE`, `AN`,
`EI` e `PR`, no `js/main.js`.

**Cores.** As variáveis do começo do `css/styles.css` definem o claro e o escuro.
Cada parte da página escolhe o seu conjunto com `data-z`.

**Currículo.** Os três PDFs ficam em `assets/`. Ao trocar, mantenha os nomes e confira
se o texto copiado do PDF sai legível e na ordem, porque é isso que os sistemas de
recrutamento leem.

**Cache.** Ao mudar o CSS ou o JavaScript, troque o `?v=` no `index.html`.

## Rodar localmente

Abrir o `index.html` com dois cliques já mostra o site. Para conferir caminhos
relativos e cache como em produção, sirva a pasta:

```bash
python3 -m http.server 4173
```

Depois abra `http://127.0.0.1:4173`.

## Publicação

O repositório está conectado à Vercel. Todo push na branch `main` publica
sozinho, sem build e sem configuração. Não existe variável de ambiente nem
processo de deploy manual.

## Acessibilidade

O que já está aplicado e não deve se perder nas próximas edições: HTML
semântico com landmarks, hierarquia de títulos sem pulos, link "Ir para os
projetos", foco visível, alvos de toque de no mínimo 44 px, contraste acima de
4,5:1, `prefers-reduced-motion` respeitado e `alt` descritivo em toda imagem de
conteúdo. Sem JavaScript, o site continua inteiro: o conteúdo é HTML, não é
gerado por script.
