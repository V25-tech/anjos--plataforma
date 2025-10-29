function createCard(title, description) {
  return `
    <div class="card">
      <h3>${title}</h3>
      <p>${description}</p>
    </div>
  `;
}

// Exemplo de uso:
document.querySelector('#cards').innerHTML = 
  createCard("Projeto 1", "Descrição do projeto 1") +
  createCard("Projeto 2", "Descrição do projeto 2");
