const receitas = [
  {
    id: 1,
    nome: "Feijoada",
    descricao: "Clássico prato brasileiro feito com feijão preto e carnes.",
    imagem:
      "https://images.unsplash.com/photo-1606312615050-d7b8f24d3d6b?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
    ingredientes: ["Feijão preto", "Carne seca", "Linguiça", "Arroz", "Farofa"],
  },
  {
    id: 2,
    nome: "Acarajé",
    descricao: "Bolinho de feijão fradinho frito no azeite de dendê.",
    imagem:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
    ingredientes: [
      "Feijão fradinho",
      "Cebola",
      "Azeite de dendê",
      "Vatapá",
      "Camarão seco",
    ],
  },
  {
    id: 3,
    nome: "Tapioca com Coco",
    descricao:
      "Tradicional delícia nordestina recheada com coco e leite condensado.",
    imagem:
      "https://images.unsplash.com/photo-1617191512415-32f6ad6f70de?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
    ingredientes: ["Goma de tapioca", "Coco ralado", "Leite condensado"],
  },
  {
    id: 4,
    nome: "Pão de Queijo",
    descricao: "Sabor mineiro com polvilho e queijo derretendo por dentro.",
    imagem:
      "https://images.unsplash.com/photo-1604908177522-3f12f3b6a8c2?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3",
    ingredientes: ["Polvilho", "Ovos", "Queijo minas", "Leite", "Óleo"],
  },
];

const container = document.getElementById("receitas-container");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.querySelector(".close");
const search = document.getElementById("search");

// Renderiza os cards
function renderReceitas(lista) {
  container.innerHTML = "";
  lista.forEach((r) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${r.imagem}" alt="${r.nome}">
      <h3>${r.nome}</h3>
      <p>${r.descricao}</p>
      <button onclick="abrirModal(${r.id})">Ver mais</button>
    `;
    container.appendChild(card);
  });
}

// Abre o modal
function abrirModal(id) {
  const receita = receitas.find((r) => r.id === id);
  if (!receita) return;
  modalBody.innerHTML = `
    <h2>${receita.nome}</h2>
    <img src="${receita.imagem}" alt="${receita.nome}">
    <h4>Ingredientes</h4>
    <ul>${receita.ingredientes.map((i) => `<li>${i}</li>`).join("")}</ul>
  `;
  modal.classList.remove("hidden");
}

// Fecha o modal
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.classList.contains("close")) {
    modal.classList.add("hidden");
  }
});

// Filtro de busca
search.addEventListener("input", () => {
  const termo = search.value.toLowerCase();
  const filtradas = receitas.filter(
    (r) =>
      r.nome.toLowerCase().includes(termo) ||
      r.descricao.toLowerCase().includes(termo)
  );
  renderReceitas(filtradas);
});

// Inicialização
renderReceitas(receitas);
document.getElementById("year").textContent = new Date().getFullYear();
