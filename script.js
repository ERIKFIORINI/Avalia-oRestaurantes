const restaurantes = [
  {
    nome: "CrossRoads",
    nota: 10,
    comida: 10,
    ambiente: 9,
    atendimento: 10,
    custo: 10,
    comentarioErik: "Melhor Hamburgueria que eu já passei, sensacional",
    comentarioSabrina: "O ambiente é lindo e bem aconchegante. Incrível ter a experiência de ver o seu pedido sendo feito.",
    imagem: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1000"
  },
  {
    nome: "Castelo Burguer",
    nota: 9.5,
    comida: 10,
    ambiente: 7,
    atendimento: 9,
    custo: 10,
    comentarioErik: "Ambiente precisa de melhorias, porém, tem lanches sensacionais",
    comentarioSabrina: "O lanche é ótimo, mas o ambiente poderia ser melhor, um lugar mais agradável de se estar",
    imagem: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000"
  }
];

const container = document.getElementById("lista-restaurantes");
const modal = document.getElementById("modal");
const detalhes = document.getElementById("detalhes");
const fechar = document.getElementById("fechar");

restaurantes.forEach(r => {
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

fechar.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});