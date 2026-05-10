
// script.js

// 🔥 FADE IN
window.addEventListener("load", () => {
  document.body.classList.add("carregado");
});

// 🔥 NAVEGAÇÃO
function irPagina(url) {
  document.body.classList.remove("carregado");

  setTimeout(() => {
    window.location.href = url;
  }, 400);
}

// 🍔 RESTAURANTES
const restaurantes = [
  {
    nome: "CrossRoads",
    nota: 10,
    comida: 10,
    ambiente: 9,
    atendimento: 10,
    custo: 10,

    comentarioErik:
      "Melhor Hamburgueria que eu já passei, sensacional",

    comentarioSabrina:
      "O ambiente é lindo e bem aconchegante. Incrível ter a experiência de ver o seu pedido sendo feito.",

    imagem:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000",
  },

  {
    nome: "Castelo Burguer",
    nota: 8.5,
    comida: 9,
    ambiente: 8,
    atendimento: 7,
    custo: 7,

    comentarioErik:
      "Uma forma bem boa de relaxar, lanches sensacionais",

    comentarioSabrina:
      "Amei o ambiente!",

    imagem:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000",
  },
  {
    nome: "Divino's",
    nota: 9.5,
    comida: 9.5,
    ambiente: 10,
    atendimento: 9,
    custo: 8.5,

    comentarioErik:
      "Ambiente sensacional, lanches excelentes, nada mais a declarar.",

    comentarioSabrina:
      "O lanche é bom, mas o custo poderia ser um pouquinho mais barato.",

    imagem:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200",
  },
  {
    nome: "Boname",
    nota: 7.5,
    comida: 7,
    ambiente: 9,
    atendimento: 8.5,
    custo: 9.5,

    comentarioErik:
      "Gostei do ambiente, porém o atendimento deixou a desejar, mas a comida é muito boa.",

    comentarioSabrina:
      "O ambiente é bom, mas o atendimento poderia melhorar um pouco.",

      imagem:"boname.jpeg",
  },
];

// ELEMENTOS
const container = document.getElementById("lista-restaurantes");
const modal = document.getElementById("modal");
const detalhes = document.getElementById("detalhes");
const fechar = document.getElementById("fechar");

// CARDS
if (container) {
  restaurantes.forEach((r) => {
    const card = document.createElement("div");

    card.classList.add("card");

    card.style.backgroundImage = `url(${r.imagem})`;

    card.innerHTML = `
      <div class="card-content">
        <h2>${r.nome}</h2>
        <p class="nota">⭐ ${r.nota}</p>
      </div>
    `;

    card.addEventListener("click", () => {

      detalhes.innerHTML = `
        <h2>${r.nome}</h2>

        <p class="nota">⭐ ${r.nota}</p>

        <hr/>

        <p>🍔 Comida: ${r.comida}</p>
        <p>🏠 Ambiente: ${r.ambiente}</p>
        <p>🤝 Atendimento: ${r.atendimento}</p>
        <p>💰 Custo: ${r.custo}</p>

        <hr/>

        <p><strong>Erik:</strong> ${r.comentarioErik}</p>

        <p><strong>Sabrina:</strong> ${r.comentarioSabrina}</p>
      `;

      modal.style.display = "flex";
    });

    container.appendChild(card);
  });
}

// FECHAR MODAL
if (fechar) {
  fechar.addEventListener("click", () => {
    modal.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// MENU
const menu = document.getElementById("menu");
const btnMenu = document.getElementById("btn-menu");

if (btnMenu) {
  btnMenu.addEventListener("click", () => {
    menu.classList.toggle("ativo");
  });
}

// SWIPE
let startX = 0;

document.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;

  // abrir
  if (startX < 50 && endX > 100) {
    if (menu) menu.classList.add("ativo");
  }

  // fechar
  if (startX > 100 && endX < 50) {
    if (menu) menu.classList.remove("ativo");
  }
});

