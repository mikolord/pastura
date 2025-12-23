function getCardImage(card) {
  const suitMap = { H:'serdce', D:'buba', C:'kresti', S:'pik' };
  const valueMap = {11:'J',12:'Q',13:'K',14:'A'};
  const value = valueMap[card.value] || card.value;
  return `assets/cards/${suitMap[card.suit]}/${value}${card.suit}.png`;
}

function renderOpenCard(card, containerId) {
  const c = document.getElementById(containerId);
  const d = document.createElement('div');
  d.className = 'card';
  const i = document.createElement('img');
  i.className = 'card-img';
  i.src = getCardImage(card);
  d.appendChild(i);
  c.appendChild(d);
}

function renderHiddenCard(containerId) {
  const c = document.getElementById(containerId);
  const d = document.createElement('div');
  d.className = 'card';
  const i = document.createElement('img');
  i.className = 'card-img';
  i.src = 'assets/cards/Rubaska/Red_Back_2.png';
  d.appendChild(i);
  c.appendChild(d);
}

// DEMO
renderHiddenCard('bot-cards');
renderOpenCard({value:8,suit:'H'}, 'player-cards');
