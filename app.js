const lista = document.querySelector('#dias');
const paineis = [...document.querySelectorAll('#agenda .dia')];
const nomes = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];

function ativarDia(indice) {
  abas.forEach((aba, posicao) => {
    const selecionada = posicao === indice;
    aba.setAttribute('aria-selected', String(selecionada));
    aba.tabIndex = selecionada ? 0 : -1;
    paineis[posicao].hidden = !selecionada;
  });
}

const abas = paineis.map((painel, indice) => {
  const aba = document.createElement('button');
  aba.type = 'button';
  aba.id = `aba-${painel.id}`;
  aba.setAttribute('role', 'tab');
  aba.setAttribute('aria-controls', painel.id);
  aba.setAttribute('aria-label', `${nomes[indice]}, ${18 + indice} de janeiro`);
  aba.innerHTML = `<span>${nomes[indice].slice(0, 3)}</span><strong>${18 + indice}</strong>`;
  painel.setAttribute('role', 'tabpanel');
  painel.setAttribute('aria-labelledby', aba.id);
  painel.tabIndex = 0;
  aba.addEventListener('click', () => ativarDia(indice));
  aba.addEventListener('keydown', (evento) => {
    const ultimo = paineis.length - 1;
    const destinos = {
      ArrowRight: indice === ultimo ? 0 : indice + 1,
      ArrowLeft: indice === 0 ? ultimo : indice - 1,
      Home: 0,
      End: ultimo
    };
    if (!Object.hasOwn(destinos, evento.key)) return;
    evento.preventDefault();
    ativarDia(destinos[evento.key]);
    abas[destinos[evento.key]].focus();
  });
  lista.append(aba);
  return aba;
});

ativarDia(0);
lista.setAttribute('role', 'tablist');
lista.hidden = false;
