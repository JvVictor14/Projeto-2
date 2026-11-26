// Menu responsivo: abre/fecha a navegação no celular
(function () {
  var botao = document.getElementById('menu-toggle');
  var nav = document.getElementById('nav');
  if (!botao || !nav) return;
  botao.addEventListener('click', function () {
    var aberto = nav.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });
})();
