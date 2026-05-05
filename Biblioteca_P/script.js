let livros = JSON.parse(localStorage.getItem('biblio-livros') || '[]');

  function salvar() {
    localStorage.setItem('biblio-livros', JSON.stringify(livros));
  }

  function notificar(msg) {
    const n = document.getElementById('notif');
    n.textContent = msg;
    n.classList.add('show');
    setTimeout(() => n.classList.remove('show'), 2500);
  }

  function atualizarEstatisticas() {
    const total = livros.length;
    const emp = livros.filter(l => l.emprestado).length;
    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-emprestados').textContent = emp;
    const txt = total === 0 ? 'nenhum livro' : total === 1 ? '1 volume' : total + ' volumes';
    document.getElementById('count-texto').textContent = txt;
  }

  function renderizarLista(lista) {
    const ul = document.getElementById('lista-livros');
    const mv = document.getElementById('mensagem-vazia');

    if (!lista || lista.length === 0) {
      ul.innerHTML = '';
      if (!document.getElementById('mensagem-vazia')) {
        const div = document.createElement('div');
        div.id = 'mensagem-vazia';
        div.innerHTML = '<div class="empty-icon">📚</div><p>Sua estante está vazia.</p><small>Adicione o primeiro volume ao acervo.</small>';
        ul.appendChild(div);
      } else {
        ul.appendChild(mv);
        mv.style.display = '';
      }
      return;
    }

    ul.innerHTML = '';

    lista.forEach((livro) => {
      const li = document.createElement('li');
      li.className = 'livro-item' + (livro.emprestado ? ' emprestado' : '');

      const statusText = livro.emprestado ? 'Emprestado' : 'Disponível';
      const statusClass = livro.emprestado ? 'emprestado' : '';
      const btnLabel = livro.emprestado ? 'Devolver' : 'Emprestar';

      li.innerHTML = `
        <div class="info">
          <span class="titulo">${livro.titulo}</span>
          <div class="meta">
            <span class="autor">${livro.autor}</span>
            <span class="ano">${livro.ano}</span>
            <span class="status-badge ${statusClass}">${statusText}</span>
          </div>
        </div>
        <div class="acoes">
          <button class="btn-action btn-status" onclick="toggleStatus(${livro.id})">${btnLabel}</button>
          <button class="btn-action btn-remover" onclick="removerLivro(${livro.id})">Remover</button>
        </div>
      `;
      ul.appendChild(li);
    });
  }

  function renderizar() {
    renderizarLista(livros);
    atualizarEstatisticas();
  }

  function adicionarLivro(e) {
    e.preventDefault();
    const titulo = document.getElementById('titulo').value.trim();
    const autor = document.getElementById('autor').value.trim();
    const ano = document.getElementById('ano').value.trim();

    const livro = { id: Date.now(), titulo, autor, ano, emprestado: false };
    livros.unshift(livro);
    salvar();
    renderizar();
    e.target.reset();
    notificar('Livro adicionado ao acervo.');
  }

  function removerLivro(id) {
    livros = livros.filter(l => l.id !== id);
    salvar();
    renderizar();
    notificar('Livro removido.');
  }

  function toggleStatus(id) {
    const livro = livros.find(l => l.id === id);
    if (livro) {
      livro.emprestado = !livro.emprestado;
      salvar();
      renderizar();
      notificar(livro.emprestado ? 'Marcado como emprestado.' : 'Devolvido ao acervo.');
    }
  }

  function filtrarLivros() {
    const q = document.getElementById('busca').value.toLowerCase();
    if (!q) { renderizarLista(livros); return; }
    const filtrados = livros.filter(l =>
      l.titulo.toLowerCase().includes(q) || l.autor.toLowerCase().includes(q)
    );
    renderizarLista(filtrados);
  }

  renderizar();