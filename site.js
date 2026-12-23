const $ = (id) => document.getElementById(id);
const dia = $('dia'), hoje = new Date();
dia.min = new Date(hoje - hoje.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const br = () => dia.value.split('-').reverse().join('/');
dia.addEventListener('change', () => { $('eco').textContent = dia.value ? br() : 'A data de vocês'; });
$('form-data').addEventListener('submit', (e) => {
  e.preventDefault();
  const texto = `Oi! Vim pelo site da Entrelaços. Nosso casamento será em ${br()}. Vocês têm essa data disponível?`;
  window.open(`https://wa.me/5569992668271?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
const abas = document.querySelectorAll('.abas button');
abas.forEach((b) => b.addEventListener('click', () => {
  abas.forEach((x) => x.setAttribute('aria-pressed', x === b));
  $('grade').classList.toggle('filtrada', !!b.dataset.f);
  document.querySelectorAll('#grade figure').forEach((f) => { f.hidden = !!b.dataset.f && f.dataset.e !== b.dataset.f; });
}));
const gaveta = document.querySelector('.gaveta');
gaveta.addEventListener('click', (e) => { if (e.target.closest('a')) gaveta.open = false; });
// flutuante: só entre a capa e o contato, onde já há botão
const vistos = new Set();
const olho = new IntersectionObserver((es) => {
  es.forEach((e) => vistos[e.isIntersecting ? 'add' : 'delete'](e.target));
  $('flutua').classList.toggle('some', vistos.size > 0);
});
olho.observe($('topo')); olho.observe($('contato'));
