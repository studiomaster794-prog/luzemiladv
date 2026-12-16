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

// Vídeo da logo: respeita quem prefere menos movimento
const video = document.querySelector('.arco__video');
if (video && matchMedia('(prefers-reduced-motion: reduce)').matches) {
  video.removeAttribute('autoplay');
  video.pause();
}

// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
