console.log("Hello Rigo from the console!");

const who = ['A lonely comedian', 'My dog', 'The mailman', 'My grandma', 'A random clown', 'My bird'];
const action = ['burned', 'ate', 'stole', 'broke', 'peed on', 'crushed'];
const what = ['my car', 'my phone', 'my homework', 'my sandwich', 'my favorite shirt'];
const when = ['in front of the office', 'before the class', 'while I was praying', 'during lunch', 'when I was sleeping', 'on my way here'];

function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateExcuse() {
  const excuse = `${getRandomItem(who)} ${getRandomItem(action)} ${getRandomItem(what)} ${getRandomItem(when)}.`;
  document.getElementById("excuse").innerText = excuse;
}

window.onload = generateExcuse;
