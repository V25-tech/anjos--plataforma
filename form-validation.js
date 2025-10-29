document.querySelector('form').addEventListener('submit', function(e) {
  const nome = document.querySelector('#nome');
  const email = document.querySelector('#email');
  let valido = true;

  if (nome.value.trim() === '') {
    alert('Nome é obrigatório');
    valido = false;
  }

  if (!email.value.includes('@')) {
    alert('Email inválido');
    valido = false;
  }

  if (!valido) e.preventDefault();
});
