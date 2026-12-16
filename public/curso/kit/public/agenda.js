const botao = document.querySelector('#abrir');
const painel = document.querySelector('#agenda');
function mostrarAgenda() {
  painel.hidden = !painel.hidden;
  botao.setAttribute('aria-expanded', String(!painel.hidden));
  botao.textContent = painel.hidden ? 'Horários' : 'Fechar horários';
}
botao.addEventListener('click', mostrarAgenda);
