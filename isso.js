function carregarEcoPulse() {
  fetch('details.json')
    .then(response => response.json())
    .then(data => {
      if (data.descricao) mostrarDescricao(data.descricao);
      if (data.comentarios) mostrarComentarios(data.comentarios);
      if (data.planos) mostrarPlanos(data.planos);
      if (data.faq) mostrarFAQ(data.faq);
    })
    .catch(error => {
      console.error('Erro ao carregar dados:', error);
    });
}

function mostrarDescricao(descricao) {
  const secao = document.getElementById('descricao');
  if (!secao) return;

  secao.innerHTML = `
    <h1>${descricao.titulo || ''}</h1>
    <p>${descricao.introducao || ''}</p>
    <ul>
      ${(descricao.itens || []).map(item => `<li>${item}</li>`).join('')}
    </ul>
  `;
}

function mostrarComentarios(comentarios) {
  const secao = document.getElementById('comentarios');
  if (!secao) return;

  secao.innerHTML = `<h1>O QUE OS USUÁRIOS ESTÃO DIZENDO</h1>
    <div class="container_bloco">
      ${comentarios.map(c => `
        <div class="bloco">
          <p>"${c.texto || ''}"</p>
          <p>${'⭐'.repeat(c.estrelas || 0)} — ${c.autor || 'Anônimo'}</p>
        </div>`).join('')}
    </div>`;
}

function mostrarPlanos(planos) {
  const secao = document.getElementById('planos');
  if (!secao) return;

  secao.innerHTML = `<h1 class="titulo-planos">PLANOS</h1>
    <div class="container-planos">
      ${planos.map(plano => `
        <div class="plano">
          <h2>${plano.nome || ''}</h2>
          <ul>
            ${(plano.itens || []).map(item => `<li>${item}</li>`).join('')}
          </ul>
          <p>${plano.descricao || ''}</p>
        </div>`).join('')}
    </div>`;
}

function mostrarFAQ(faqs) {
  const secao = document.getElementById('faq');
  if (!secao) return;

  secao.innerHTML = `<h1 class="forma">PERGUNTAS FREQUENTES</h1>
    ${faqs.map(f => `
      <div class="faq-item">
        <h2>${f.pergunta || ''}</h2>
        <p>${f.resposta || ''}</p>
      </div>`).join('')}
  `;
}
