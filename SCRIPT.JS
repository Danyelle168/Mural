
/* CONTADOR DE TEMPO */
let tempo = 0;
const spanTempo = document.getElementById("tempo");

setInterval(() => {
    tempo++;
    spanTempo.textContent = tempo;
}, 1000);

/* ANIMAÇÃO ALEATÓRIA NAS FOTOS */
const fotos = document.querySelectorAll(".polaroid");

setInterval(() => {
    fotos.forEach(foto => {
        const rotacao = Math.random() * 6 - 3; // -3 a 3 graus
        foto.style.transform = `rotate(${rotacao}deg)`;
    });
}, 3000);

/* CLIQUE PARA DESTACAR FOTO */
fotos.forEach(foto => {
    foto.addEventListener("click", () => {
        foto.classList.toggle("ativa");
    });
});