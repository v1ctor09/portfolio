/* ============================================================
   ⚙️ CONFIGURAÇÃO DO PORTFÓLIO — edite aqui! 👇
   Este é o ÚNICO arquivo que você precisa mexer pra deixar
   o site com a sua cara. Salve e dê F5 no navegador.
   ============================================================ */

const SITE = {
  /* ---------- Sobre você ---------- */
  name: "João Victor Santos de Sá",                 // seu nome
  role: "Desenvolvedor Front-end",     // o que você faz
  typed: [                             // frases que digitam no hero
    "Desenvolvedor Front-end.",
    "Criador de interfaces.",
    "Fã de JavaScript puro.",
  ],
  intro:                               // parágrafo do hero
    "Construo interfaces rápidas e acessíveis com <b>HTML</b>, <b>CSS</b> e <b>JavaScript</b> — do conceito ao deploy. Foco em código limpo e experiências que funcionam bem em qualquer tela.",
  meta: ["📍 Santana de Parnaíba, SP", "💼 Aberto a oportunidades", "⚡ Disponível pra freelas"],

  /* ---------- Sobre mim (texto) ---------- */
  about: [
    "Oi, eu sou o João Victor — desenvolvedor front-end de Santana de Parnaíba/SP. Comecei a programar por curiosidade e hoje construo interfaces completas, do layout ao comportamento, usando HTML, CSS e JavaScript puro.",
    "Nos meus projetos principais criei um clone da Netflix e um e-commerce inteiro (MEUMERCADO), cuidando de tudo: estrutura, visual, animações, carrinho e validação de formulários. Foi na prática que aprendi a transformar uma ideia em uma página que funciona de verdade.",
    "Gosto de código limpo, de resolver problemas e de deixar as interfaces boas em qualquer tela. Estou começando minha carreira e aberto a oportunidades, freelas e projetos colaborativos — bora conversar?",
  ],
  stack: ["HTML5", "CSS3", "JavaScript", "Git"],

  /* ---------- Contato ---------- */
  email: "joaobrgd8@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/v1ctor09" },
    { label: "LinkedIn", url: "https://linkedin.com/in/v1ctor09" },
    { label: "Instagram", url: "https://instagram.com/sa.jotta" },
  ],

  /* ---------- Projetos ----------
     Para adicionar: copie um bloco { ... }, cole e mude os campos.
     destaque: true  → aparece a badge "DESTAQUE"
     demo/código: cole o link real (hoje estão como "#")
  ---------- */
  projects: [
    {
      title: "Clone Netflix",
      destaque: true,
      thumb: "assets/p-netflix.svg",
      desc: "Interface de streaming inspirada na Netflix: hero dinâmico, carrosséis com setas, navbar que muda no scroll e 39 títulos em 6 categorias. JavaScript puro.",
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://v1ctor09.github.io/clone-netflix/",
      code: "https://github.com/v1ctor09/clone-netflix",
    },
    {
      title: "MEUMERCADO",
      destaque: true,
      thumb: "assets/p-mercadinho.svg",
      desc: "E-commerce completo com catálogo, busca sem acento, página de produto com seletor de quantidade, carrinho persistente e checkout com validação.",
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://v1ctor09.github.io/meumercado/",
      code: "https://github.com/v1ctor09/meumercado",
    },
    {
      title: "Clima Agora",
      destaque: true,
      thumb: "assets/p-clima.svg",
      desc: "Previsão do tempo por cidade com dados ao vivo via API REST (Open-Meteo): busca com sugestões, teclado, estados de loading/erro e previsão de 5 dias. JavaScript puro com fetch.",
      tags: ["HTML", "CSS", "JavaScript"],
      demo: "https://v1ctor09.github.io/clima-app/",
      code: "https://github.com/v1ctor09/clima-app",
    },
    /* 👆 Para adicionar projetos novos: copie este bloco, cole abaixo
       e mude title, thumb, desc, tags, demo e code. */
  ],
};
