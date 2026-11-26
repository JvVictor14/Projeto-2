// Gerenciador de tarefas (executa no navegador; dados salvos no localStorage)
(function () {
  var CHAVE = 'gerenciador-tarefas:v1';
  var tarefas = carregar();
  var filtro = 'todas';

  var form = document.getElementById('form-tarefa');
  var campoTitulo = document.getElementById('titulo');
  var campoPrioridade = document.getElementById('prioridade');
  var lista = document.getElementById('lista');
  var filtros = document.querySelectorAll('.filtro');
  var btnLimpar = document.getElementById('limpar');
  var elTotal = document.getElementById('stat-total');
  var elPendentes = document.getElementById('stat-pendentes');
  var elConcluidas = document.getElementById('stat-concluidas');

  var ROTULO = { alta: 'Alta', media: 'Média', baixa: 'Baixa' };

  function carregar() {
    try {
      var dados = JSON.parse(localStorage.getItem(CHAVE));
      return Array.isArray(dados) ? dados : [];
    } catch (e) {
      return [];
    }
  }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(tarefas)); } catch (e) { /* ignora */ }
  }

  function novoId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function visiveis() {
    if (filtro === 'pendentes') return tarefas.filter(function (t) { return !t.concluida; });
    if (filtro === 'concluidas') return tarefas.filter(function (t) { return t.concluida; });
    return tarefas;
  }

  function render() {
    lista.innerHTML = '';
    var itens = visiveis();

    if (itens.length === 0) {
      var vazio = document.createElement('li');
      vazio.className = 'vazio';
      vazio.textContent = tarefas.length === 0
        ? 'Nenhuma tarefa ainda. Adicione a primeira acima!'
        : 'Nenhuma tarefa neste filtro.';
      lista.appendChild(vazio);
    }

    itens.forEach(function (t) {
      var li = document.createElement('li');
      li.className = 'tarefa ' + t.prioridade + (t.concluida ? ' concluida' : '');

      var check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = t.concluida;
      check.setAttribute('data-id', t.id);
      check.setAttribute('aria-label', 'Concluir tarefa');

      var titulo = document.createElement('span');
      titulo.className = 'titulo-tarefa';
      titulo.textContent = t.titulo; // textContent evita injeção de HTML

      var badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = ROTULO[t.prioridade] || 'Média';

      var excluir = document.createElement('button');
      excluir.type = 'button';
      excluir.className = 'excluir';
      excluir.setAttribute('data-id', t.id);
      excluir.setAttribute('aria-label', 'Excluir tarefa');
      excluir.textContent = '\u00D7';

      li.appendChild(check);
      li.appendChild(titulo);
      li.appendChild(badge);
      li.appendChild(excluir);
      lista.appendChild(li);
    });

    var concluidas = tarefas.filter(function (t) { return t.concluida; }).length;
    elTotal.textContent = tarefas.length;
    elConcluidas.textContent = concluidas;
    elPendentes.textContent = tarefas.length - concluidas;

    filtros.forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-filtro') === filtro);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var texto = campoTitulo.value.trim();
    if (!texto) { campoTitulo.focus(); return; }
    tarefas.unshift({ id: novoId(), titulo: texto, prioridade: campoPrioridade.value, concluida: false });
    salvar();
    campoTitulo.value = '';
    campoTitulo.focus();
    render();
  });

  lista.addEventListener('change', function (e) {
    var id = e.target.getAttribute('data-id');
    if (!id) return;
    tarefas.forEach(function (t) { if (t.id === id) t.concluida = e.target.checked; });
    salvar();
    render();
  });

  lista.addEventListener('click', function (e) {
    if (!e.target.classList.contains('excluir')) return;
    var id = e.target.getAttribute('data-id');
    tarefas = tarefas.filter(function (t) { return t.id !== id; });
    salvar();
    render();
  });

  filtros.forEach(function (b) {
    b.addEventListener('click', function () {
      filtro = b.getAttribute('data-filtro');
      render();
    });
  });

  btnLimpar.addEventListener('click', function () {
    tarefas = tarefas.filter(function (t) { return !t.concluida; });
    salvar();
    render();
  });

  render();
})();
