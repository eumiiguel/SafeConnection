document.addEventListener('DOMContentLoaded', () => {
  const usuario = exigirLogin();
  if (!usuario) return;

  const circulo = document.getElementById('circulo-respiracao');
  const texto = document.getElementById('texto-fase');
  const contadorEl = document.getElementById('contador-ciclos');
  const btnIniciar = document.getElementById('btn-iniciar-respiracao');
  const btnParar = document.getElementById('btn-parar-respiracao');

  // Respiração 4-4-6-2: inspira 4s, segura 4s, expira 6s, segura 2s (ritmo calmo, fácil de seguir)
  const FASES = [
    { texto: 'Inspire...', duracaoMs: 4000, classe: 'crescendo' },
    { texto: 'Segure', duracaoMs: 4000, classe: 'crescendo' },
    { texto: 'Expire...', duracaoMs: 6000, classe: 'encolhendo' },
    { texto: 'Segure', duracaoMs: 2000, classe: 'encolhendo' },
  ];

  let indiceFase = 0;
  let ciclos = 0;
  let temporizador = null;
  let ativo = false;

  function definirDuracaoTransicao(ms) {
    circulo.style.transitionDuration = `${ms / 1000}s`;
  }

  function proximaFase() {
    if (!ativo) return;

    const fase = FASES[indiceFase];
    texto.textContent = fase.texto;
    definirDuracaoTransicao(fase.duracaoMs);
    circulo.classList.remove('crescendo', 'encolhendo');
    // força o navegador a "perceber" a troca de classe antes de aplicar de novo
    void circulo.offsetWidth;
    circulo.classList.add(fase.classe);

    if (indiceFase === 0) {
      ciclos += 1;
      contadorEl.textContent = `Ciclo ${ciclos}`;
    }

    indiceFase = (indiceFase + 1) % FASES.length;
    temporizador = setTimeout(proximaFase, fase.duracaoMs);
  }

  function iniciar() {
    ativo = true;
    indiceFase = 0;
    ciclos = 0;
    btnIniciar.style.display = 'none';
    btnParar.style.display = 'block';
    proximaFase();
  }

  function parar() {
    ativo = false;
    clearTimeout(temporizador);
    definirDuracaoTransicao(600);
    circulo.classList.remove('crescendo', 'encolhendo');
    texto.textContent = 'Toque em Iniciar';
    contadorEl.textContent = '';
    btnIniciar.style.display = 'block';
    btnParar.style.display = 'none';
  }

  btnIniciar.addEventListener('click', iniciar);
  btnParar.addEventListener('click', parar);
});
