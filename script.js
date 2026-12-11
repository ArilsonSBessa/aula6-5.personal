/* =====================================================================
   O Bootstrap cuida do grid e dos componentes; aqui fica só a identidade.
   Paleta "com energia": laranja vibrante + amarelo + grafite.
   Todos os pares de texto e fundo têm contraste de pelo menos 4,5 : 1
   (a tabela completa está no arquivo contrastes.md).
   ===================================================================== */

/* Fontes do Google Fonts: Montserrat (títulos, forte) e Open Sans (texto, fácil de ler) */
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800&family=Open+Sans:wght@400;600&display=swap");

/* ===== Variáveis: a paleta e a tipografia da Marina ===== */
:root {
    /* Cores principais */
    --cor-primaria: #c2410c;         /* laranja energia */
    --cor-primaria-escura: #9a3412;  /* laranja queimado: títulos e hover */
    --cor-destaque: #facc15;         /* amarelo: selo e borda do plano em destaque */
    --cor-grafite: #1f2937;          /* rodapé e texto sobre o amarelo */

    /* Fundos */
    --cor-fundo: #fffaf5;            /* creme bem claro */
    --cor-superficie: #ffffff;       /* cartões */
    --cor-fundo-contato: #fff1e6;    /* pêssego claro */

    /* Textos e linhas */
    --cor-texto: #1f2937;
    --cor-texto-suave: #4b5563;
    --cor-branca: #ffffff;
    --cor-linha: #fde2cc;            /* só decoração (bordas), não é texto */

    /* Tipografia */
    --fonte-titulo: "Montserrat", Arial, sans-serif;
    --fonte-principal: "Open Sans", Arial, sans-serif;
    --fonte-tamanho-base: 17px;      /* um pouco maior: leitura no celular, sob o sol */
}

/* ===== Reset ===== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* ===== Base ===== */
body {
    font-family: var(--fonte-principal);
    font-size: var(--fonte-tamanho-base);
    color: var(--cor-texto);
    background-color: var(--cor-fundo);
    line-height: 1.6;
}

h1,
h2,
h3 {
    font-family: var(--fonte-titulo);
    line-height: 1.2;
}

h2 {
    color: var(--cor-primaria-escura);
    font-weight: 800;
}

/* ===== Cabeçalho e rodapé ===== */
header {
    background-color: var(--cor-primaria);
    color: var(--cor-branca);
}

header h1 {
    font-weight: 800;
    letter-spacing: 1px;
    text-transform: uppercase;
}

header p {
    color: var(--cor-branca);
    font-weight: 600;
}

footer {
    background-color: var(--cor-grafite);
    color: var(--cor-branca);
}

/* ===== Planos ===== */
.card {
    background-color: var(--cor-superficie);
}

.card-title {
    color: var(--cor-primaria);
    font-weight: 800;
}

.preco {
    font-family: var(--fonte-titulo);
    font-size: 1.75rem;
    font-weight: 800;
    color: var(--cor-primaria);
}

.preco span {
    font-family: var(--fonte-principal);
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--cor-texto-suave);
}

.card li {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--cor-linha);
}

/* O plano do meio em destaque: borda amarela pela variável do card */
.plano-destaque {
    --bs-card-border-width: 3px;
    --bs-card-border-color: var(--cor-destaque);
}

/* Texto grafite sobre o amarelo: o branco não daria contraste */
.badge-mais-vendido {
    background-color: var(--cor-destaque);
    color: var(--cor-grafite);
    font-weight: 700;
}

/* ===== Botão na cor da Marina ===== */
.btn-primary {
    --bs-btn-bg: var(--cor-primaria);
    --bs-btn-border-color: var(--cor-primaria);
    --bs-btn-color: var(--cor-branca);
    --bs-btn-hover-bg: var(--cor-primaria-escura);
    --bs-btn-hover-border-color: var(--cor-primaria-escura);
    --bs-btn-hover-color: var(--cor-branca);
    --bs-btn-active-bg: var(--cor-primaria-escura);
    --bs-btn-active-border-color: var(--cor-primaria-escura);
    font-weight: 600;
}

/* ===== Contato ===== */
#contato {
    background-color: var(--cor-fundo-contato);
}

#contato a {
    color: var(--cor-primaria-escura);
    font-weight: 600;
}