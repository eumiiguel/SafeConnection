// Widget de acessibilidade: cria sozinho o botão flutuante e o painel,
// funciona em qualquer página só incluindo este arquivo.
(function () {
  const CHAVE_FONTE = 'safeconnection_fonte';
  const CHAVE_CONTRASTE = 'safeconnection_alto_contraste';
  const FONTE_MIN = 85;
  const FONTE_MAX = 150;
  const FONTE_PASSO = 10;

  function lerFonte() {
    const valor = Number(localStorage.getItem(CHAVE_FONTE));
    return valor && valor >= FONTE_MIN && valor <= FONTE_MAX ? valor : 100;
  }

  function aplicarFonte(percentual) {
    document.documentElement.style.fontSize = `${percentual}%`;
    localStorage.setItem(CHAVE_FONTE, String(percentual));
  }

  function lerContraste() {
    return localStorage.getItem(CHAVE_CONTRASTE) === 'true';
  }

  function aplicarContraste(ligado) {
    document.body.classList.toggle('alto-contraste', ligado);
    localStorage.setItem(CHAVE_CONTRASTE, ligado ? 'true' : 'false');
  }

  // aplica o que já estava salvo assim que o script carrega, antes de montar o painel
  aplicarFonte(lerFonte());

  document.addEventListener('DOMContentLoaded', () => {
    aplicarContraste(lerContraste());

    const botao = document.createElement('button');
    botao.className = 'botao-acessibilidade';
    botao.type = 'button';
    botao.title = 'Acessibilidade';
    botao.setAttribute('aria-label', 'Abrir opções de acessibilidade');
    botao.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="1.6" fill="currentColor" stroke="none"/><path d="M4 8.5c2.7 1 5.3 1.5 8 1.5s5.3-.5 8-1.5"/><path d="M12 10v4"/><path d="M12 14l-3 7"/><path d="M12 14l3 7"/><path d="M8.5 12.5L6 18"/><path d="M15.5 12.5L18 18"/></svg>';

    const painel = document.createElement('div');
    painel.className = 'painel-acessibilidade';
    painel.innerHTML = `
      <h3>Acessibilidade</h3>
      <div class="linha-fonte">
        <button type="button" id="fonte-menos" aria-label="Diminuir tamanho da fonte">A-</button>
        <button type="button" id="fonte-mais" aria-label="Aumentar tamanho da fonte">A+</button>
      </div>
      <div class="switch-contraste">
        <span>Alto contraste</span>
        <button type="button" id="botao-contraste" aria-label="Ativar ou desativar alto contraste"></button>
      </div>
      <button type="button" class="link-restaurar" id="restaurar-acessibilidade">Restaurar padrão</button>
    `;

    document.body.appendChild(painel);
    document.body.appendChild(botao);

    const btnContraste = painel.querySelector('#botao-contraste');
    function atualizarBotaoContraste() {
      btnContraste.classList.toggle('ligado', lerContraste());
    }
    atualizarBotaoContraste();

    botao.addEventListener('click', () => painel.classList.toggle('aberto'));

    document.addEventListener('click', (evento) => {
      if (!painel.contains(evento.target) && evento.target !== botao && !botao.contains(evento.target)) {
        painel.classList.remove('aberto');
      }
    });

    painel.querySelector('#fonte-mais').addEventListener('click', () => {
      aplicarFonte(Math.min(FONTE_MAX, lerFonte() + FONTE_PASSO));
    });
    painel.querySelector('#fonte-menos').addEventListener('click', () => {
      aplicarFonte(Math.max(FONTE_MIN, lerFonte() - FONTE_PASSO));
    });
    btnContraste.addEventListener('click', () => {
      aplicarContraste(!lerContraste());
      atualizarBotaoContraste();
    });
    painel.querySelector('#restaurar-acessibilidade').addEventListener('click', () => {
      aplicarFonte(100);
      aplicarContraste(false);
      atualizarBotaoContraste();
    });
  });
})();
