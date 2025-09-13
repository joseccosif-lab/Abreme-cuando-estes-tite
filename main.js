onload = () =>{
    document.body.classList.remove("container");
};
// Mensajes que aparecen y desaparecen
const messages = [
  "todo sobre ti es importante",
  "tu cabello",
  "tu nombre",
  "tus ojos",
"tu personalidad",
  "tu risa ",
  "tu sonrisa",
    "tu voz hermosa",
    "tu forma de ser",
    "tu forma de pensar",
    "tu alegria",
    "tu amabilidad",
    "tu belleza",
    "tus mensajes",
    "tu estilo",
    "tu perfeccion",
    "el tiempo que pasamos juntos",
    "el simple sonido de ti",
    "el simple hecho de que existas",
    "el que seas tú",
    "el como me haces feliz",
    "en solo 2 segundos ",
    "la forma en la que hablas conmigo",
    "la forma en la que nos conocimos",
    "y aunque lejos estes",
    "para mi ya estas cerca",
    "tu fuerza",
    "tu ternura",
    "tu sinceridad",
    "tu confianza",
    "tu valentia",
    "tu creatividad",
    "tu responsabilidad",
    "tu paciencia",
    "tu dedicacion",
    "tu valentia",
    "tu valentia",
    "tu valentia",
];
let msgIndex = 0;
const msgDiv = document.getElementById("messages");

function showMessage() {
  msgDiv.textContent = messages[msgIndex];
  msgIndex = (msgIndex + 1) % messages.length;
}
setInterval(showMessage, 3000);
showMessage();

// Corazones cayendo
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 2 + "s";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 500);

// Música (asegurar reproducción en navegadores con bloqueo)
const music = document.getElementById("bg-music");
document.body.addEventListener("click", () => {
  music.play();
});
