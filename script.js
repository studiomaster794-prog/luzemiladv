// Cabeçalho muda de cor ao rolar a página
const topo = document.getElementById('topo');
const aoRolar = () => topo.classList.toggle('rolou', window.scrollY > 40);
aoRolar();
window.addEventListener('scroll', aoRolar, { passive: true });

// Menu do celular
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const fecharMenu = () => {
  menu.classList.remove('aberto');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-label', 'Abrir menu');
};
menuBtn.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  menuBtn.setAttribute('aria-expanded', String(aberto));
  menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
});
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// Marca no menu a seção que está na tela
const links = [...document.querySelectorAll('.menu > a[href^="#"]')];
const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const observador = new IntersectionObserver((itens) => {
  itens.forEach((item) => {
    if (!item.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + item.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => observador.observe(s));

// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
