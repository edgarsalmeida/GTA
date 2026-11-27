let nome = document.querySelector(".nome");
let personagem = document.querySelector(".personagem");

function trocarPersonagem(nomePersonagem, imagemPersonagem, corPersonagem) {
    console.log(imagemPersonagem);
    console.log(nomePersonagem);

    nome.innerHTML = nomePersonagem;
    personagem.src = imagemPersonagem;
    nome.style.color = corPersonagem;
}

function lerfoto(foto) {
    let leitor = new FileReader();
    leitor.readAsDataURL(foto.files[0]);

    leitor.onload = async function() {
        let desenho = await puter.ai.txt2img("Transforme a foto em um personagem de GTA6",
            {
                model: "replicate:openai/gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium",
                providerOptions: { background: "transparent" }
            })
        trocarPersonagem("Você", desenho, "#bfcf56");
        console.log(desenho);
    }

}