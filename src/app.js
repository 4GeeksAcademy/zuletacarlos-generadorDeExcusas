console.log("Hello Rigo from the console!");

let resultado = "My Dog crushed my phone when I was sleeping";
document.getElementById("excuse").innerText = resultado;

const who = ['A lonely comedian', 'My dog', 'The mailman', 'My grandma', 'A random clown', 'My bird'];
const action = ['burned', 'ate', 'stole', 'broke', 'peed on', 'crushed'];
const what = ['my car', 'my phone', 'my homework', 'my sandwich', 'my favorite shirt'];
const when = ['in front of the office', 'before the class', 'while I was praying', 'during lunch', 'when I was sleeping', 'on my way here'];

function generateExcuse() {
  const excuse = `${who[Math.floor(Math.random() * who.length)]} ` +
                 `${action[Math.floor(Math.random() * action.length)]} ` +
                 `${what[Math.floor(Math.random() * what.length)]} ` +
                 `${when[Math.floor(Math.random() * when.length)]}.`;

  document.getElementById("excuse").innerText = excuse;
}

document.addEventListener("DOMContentLoaded", generateExcuse);
