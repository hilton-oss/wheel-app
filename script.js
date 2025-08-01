
let prizes = [
  { label: "🎁 Скидка 10%", link: "https://example.com/discount10" },
  { label: "🎉 Бесплатный доступ на 3 дня", link: "https://example.com/free3" },
  { label: "🔥 Секретный бонус", link: "https://example.com/secret" },
  { label: "👕 Мерч в подарок", link: "https://example.com/merch" },
  { label: "🚀 Пробная подписка", link: "https://example.com/trial" }
];

let wheel = new Winwheel({
  'numSegments': prizes.length,
  'outerRadius': 230,
  'segments': prizes.map(p => ({ fillStyle: '#eae56f', text: p.label })),
  'animation': {
    'type': 'spinToStop',
    'duration': 5,
    'spins': 8,
    'callbackFinished': alertPrize
  }
});

let spinning = false;

document.getElementById("spinBtn").addEventListener("click", () => {
  if (!spinning) {
    spinning = true;
    document.getElementById("result").classList.add("hidden");
    wheel.startAnimation();
  }
});

function alertPrize(indicatedSegment) {
  const prizeIndex = prizes.findIndex(p => p.label === indicatedSegment.text);
  const prize = prizes[prizeIndex];
  document.getElementById("prizeText").innerText = `Вы выиграли: ${prize.label}`;
  document.getElementById("claimBtn").href = prize.link;
  document.getElementById("result").classList.remove("hidden");
  spinning = false;
}
