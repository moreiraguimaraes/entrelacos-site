const $ = (id) => document.getElementById(id);
const dia = $('dia'), hoje = new Date();
dia.min = new Date(hoje - hoje.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const br = (d) => d.split('-').reverse().join('/');
dia.addEventListener('change', () => { $('eco').textContent = dia.value ? br(dia.value) : 'A data de vocês'; });
// formulário de consulta: nada é guardado, as respostas só viram a mensagem do WhatsApp
const consulta = $('consulta'), fc = $('form-consulta'), campos = fc.elements;
let interesse = '';
campos.data.min = dia.min;
const ajustar = () => {
  campos.data.disabled = campos.semData.checked;
  if (campos.semData.checked) campos.data.value = '';
  $('qual').hidden = campos.local.value !== 'sim';
};
const abrir = (tipo, data) => {
  interesse = tipo.startsWith('Assessoria') ? tipo : '';
  campos.semData.checked = tipo === 'sem-data';
  if (data) campos.data.value = data;
  ajustar();
  consulta.showModal();
};
fc.addEventListener('change', ajustar);
document.querySelectorAll('[data-consulta]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); abrir(a.dataset.consulta, dia.value); }));
$('form-data').addEventListener('submit', (e) => { e.preventDefault(); abrir('', dia.value); });
consulta.addEventListener('click', (e) => { if (e.target === consulta) consulta.close(); });
fc.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = campos.nome.value.trim(), onde = campos.nomeLocal.value.trim();
  const local = campos.local.value === 'sim' ? `já temos${onde ? ` (${onde})` : ''}` : campos.local.value;
  const texto = [
    'Oi! Vim pelo site da Entrelaços e quero consultar a nossa data.', '',
    nome && `*Nome:* ${nome}`,
    `*Data:* ${campos.data.value ? br(campos.data.value) : 'não sabemos ainda'}`,
    `*Local:* ${local}`,
    `*Convidados:* ${campos.convidados.value}`,
    interesse && `*Interesse:* ${interesse}`,
  ].filter((l, i) => l || i === 1).join('\n');
  window.open(`https://wa.me/5569992668271?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  consulta.close();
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
