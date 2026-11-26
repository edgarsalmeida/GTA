let nome = document.querySelector(".nome");
let personagem = document.querySelector(".personagem");

function trocarPersonagem(nomePersonagem, imagemPersonagem, corPersonagem) {
    console.log(imagemPersonagem);
    console.log(nomePersonagem);

    nome.innerHTML = nomePersonagem;
    personagem.src = imagemPersonagem;
    nome.style.color = corPersonagem;
}