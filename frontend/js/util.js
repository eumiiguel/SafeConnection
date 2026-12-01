// Funções de apoio usadas em várias telas

function iniciaisDe(nome) {
  return nome
    .split(' ')
    .filter((parte) => parte.length > 2)
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

// Foto redonda do profissional; se a imagem não carregar (sem internet), mostra as iniciais
function avatarHtml(profissional, tamanho) {
  const estilo = `width:${tamanho}px; height:${tamanho}px; min-width:${tamanho}px; font-size:${Math.round(tamanho * 0.32)}px;`;
  const iniciais = iniciaisDe(profissional.nome);

  if (!profissional.foto_url) {
    return `<div class="avatar-inicial" style="${estilo}">${iniciais}</div>`;
  }
  return `<img class="avatar-foto" src="${profissional.foto_url}" alt="Foto de ${profissional.nome}" data-iniciais="${iniciais}" style="${estilo}">`;
}

function instalarFallbackDeFotos(container) {
  container.querySelectorAll('img.avatar-foto').forEach((img) => {
    img.addEventListener('error', () => {
      const substituto = document.createElement('div');
      substituto.className = 'avatar-inicial';
      substituto.style.cssText = img.style.cssText;
      substituto.textContent = img.dataset.iniciais;
      img.replaceWith(substituto);
    });
  });
}

const DIAS_SEMANA_COMPLETO = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

// '2026-09-25' + '10:00' -> 'sexta, 25/09 às 10:00'
function formatarDataConsulta(dataISO, hora) {
  const [ano, mes, dia] = dataISO.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);
  const dd = String(dia).padStart(2, '0');
  const mm = String(mes).padStart(2, '0');
  return `${DIAS_SEMANA_COMPLETO[data.getDay()]}, ${dd}/${mm} às ${hora}`;
}
