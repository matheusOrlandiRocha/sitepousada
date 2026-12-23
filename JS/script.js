
// ========================================
// GALERIAS DE FOTOS - LIGHTBOX
// ========================================

// Elementos do HTML
const lightbox = document.getElementById("lightbox");
const imagemAmpliada = document.getElementById("imagem-ampliada");
const contadorFotos = document.getElementById("contador-fotos");

const fecharLightbox = document.getElementById("fechar-lightbox");
const imagemAnterior = document.getElementById("imagem-anterior");
const imagemProxima = document.getElementById("imagem-proxima");


// Identifica as galerias existentes na página
const galerias = Array.from(
    document.querySelectorAll(
        ".chale-galeria, .galeria-fotos, .galeria-passeio"
    )
).map(galeria => Array.from(
    galeria.querySelectorAll(
        ".foto-chale img, .foto-galeria img, .foto-passeio img"
    )
)).filter(fotos => fotos.length > 0);


// ========================================
// CONTROLE DO LIGHTBOX
// ========================================

if (
    lightbox &&
    imagemAmpliada &&
    contadorFotos &&
    fecharLightbox &&
    imagemAnterior &&
    imagemProxima
) {

    let galeriaAtual = [];
    let indiceAtual = 0;


    // ABRIR LIGHTBOX
    function abrirLightbox(galeria, indice) {

        galeriaAtual = galeria;
        indiceAtual = indice;

        atualizarImagem();

        lightbox.classList.add("ativo");
        document.body.style.overflow = "hidden";
    }


    // FECHAR LIGHTBOX
    function fecharVisualizacao() {

        lightbox.classList.remove("ativo");
        document.body.style.overflow = "";
    }


    // ATUALIZAR IMAGEM E CONTADOR
    function atualizarImagem() {

        const foto = galeriaAtual[indiceAtual];

        imagemAmpliada.src = foto.src;
        imagemAmpliada.alt = foto.alt;

        contadorFotos.textContent =
            `${indiceAtual + 1} / ${galeriaAtual.length}`;

        // Reinicia a animação de entrada
        imagemAmpliada.style.animation = "none";
        void imagemAmpliada.offsetWidth;
        imagemAmpliada.style.animation = "";
    }


    // IMAGEM ANTERIOR
    function mostrarAnterior() {

        indiceAtual--;

        if (indiceAtual < 0) {
            indiceAtual = galeriaAtual.length - 1;
        }

        atualizarImagem();
    }


    // PRÓXIMA IMAGEM
    function mostrarProxima() {

        indiceAtual++;

        if (indiceAtual >= galeriaAtual.length) {
            indiceAtual = 0;
        }

        atualizarImagem();
    }


    // CLIQUE NAS FOTOGRAFIAS
    galerias.forEach(galeria => {

        galeria.forEach((foto, indice) => {

            foto.addEventListener("click", () => {
                abrirLightbox(galeria, indice);
            });

        });

    });


    // EVENTOS DOS BOTÕES
    fecharLightbox.addEventListener("click", fecharVisualizacao);

    imagemAnterior.addEventListener("click", mostrarAnterior);

    imagemProxima.addEventListener("click", mostrarProxima);


    // FECHAR AO CLICAR NO FUNDO
    lightbox.addEventListener("click", evento => {

        if (evento.target === lightbox) {
            fecharVisualizacao();
        }

    });


    // NAVEGAÇÃO PELO TECLADO
    document.addEventListener("keydown", evento => {

        if (!lightbox.classList.contains("ativo")) {
            return;
        }

        if (evento.key === "Escape") {
            fecharVisualizacao();
        }

        if (evento.key === "ArrowLeft") {
            mostrarAnterior();
        }

        if (evento.key === "ArrowRight") {
            mostrarProxima();
        }

    });


    // ========================================
    // NAVEGAÇÃO POR GESTOS - CELULAR
    // ========================================

    let toqueInicialX = 0;
    let toqueFinalX = 0;

    lightbox.addEventListener("touchstart", evento => {

        toqueInicialX = evento.changedTouches[0].screenX;

    }, { passive: true });


    lightbox.addEventListener("touchend", evento => {

        if (!lightbox.classList.contains("ativo")) {
            return;
        }

        toqueFinalX = evento.changedTouches[0].screenX;

        const distancia = toqueFinalX - toqueInicialX;
        const limite = 50;

        if (Math.abs(distancia) < limite) {
            return;
        }

        if (distancia < 0) {
            mostrarProxima();
        } else {
            mostrarAnterior();
        }

    }, { passive: true });

}


    // EFEITO LUA E SOL NA LOGO

    const logo = document.querySelector("#icone");

    if (logo) {

        logo.addEventListener("click", () => {

            logo.classList.toggle("ativo");

        });

    }