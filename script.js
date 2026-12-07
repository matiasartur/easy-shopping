const DESLOCAMENTO_MAXIMO_PARALLAX = 14;
const ATRASO_DOS_CONTADORES = 1000;
const DURACAO_DOS_CONTADORES = 1800;

function usuarioPrefereMenosMovimento() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function dispositivoTemMouse() {
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function menuEstaAberto() {
    return document.body.classList.contains("menu-aberto");
}

function definirMenuAberto(aberto) {
    const botaoMenu = document.querySelector(".menu-botao");

    document.body.classList.toggle("menu-aberto", aberto);
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
}

function fecharMenuAoApertarEsc(evento) {
    if (evento.key !== "Escape" || !menuEstaAberto()) {
        return;
    }

    definirMenuAberto(false);
    document.querySelector(".menu-botao").focus();
}

function iniciarMenu() {
    const botaoMenu = document.querySelector(".menu-botao");
    const fundoMenu = document.querySelector(".menu-fundo");
    const linksMenu = document.querySelectorAll(".menu a");

    botaoMenu.addEventListener("click", () => definirMenuAberto(!menuEstaAberto()));
    fundoMenu.addEventListener("click", () => definirMenuAberto(false));

    linksMenu.forEach((link) => {
        link.addEventListener("click", () => definirMenuAberto(false));
    });

    document.addEventListener("keydown", fecharMenuAoApertarEsc);

    const telaDesktop = window.matchMedia("(min-width: 901px)");

    telaDesktop.addEventListener("change", (evento) => {
        if (evento.matches) {
            definirMenuAberto(false);
        }
    });
}

function calcularDirecao(posicao, tamanhoDaTela) {
    return (posicao / tamanhoDaTela - 0.5) * 2;
}

function moverCamada(camada, direcaoX, direcaoY) {
    const profundidade = Number(camada.dataset.profundidade || 1);
    const deslocamento = DESLOCAMENTO_MAXIMO_PARALLAX * profundidade;

    camada.style.setProperty("--parallax-x", `${direcaoX * deslocamento}px`);
    camada.style.setProperty("--parallax-y", `${direcaoY * deslocamento}px`);
}

function aplicarParallax(camadas, evento) {
    const direcaoX = calcularDirecao(evento.clientX, window.innerWidth);
    const direcaoY = calcularDirecao(evento.clientY, window.innerHeight);

    camadas.forEach((camada) => moverCamada(camada, direcaoX, direcaoY));
}

function iniciarParallax() {
    const camadas = document.querySelectorAll("[data-parallax]");

    if (camadas.length === 0 || !dispositivoTemMouse() || usuarioPrefereMenosMovimento()) {
        return;
    }

    let quadroAgendado = false;

    window.addEventListener("pointermove", (evento) => {
        if (quadroAgendado) {
            return;
        }

        quadroAgendado = true;

        requestAnimationFrame(() => {
            aplicarParallax(camadas, evento);
            quadroAgendado = false;
        });
    });
}

function suavizarSaida(progresso) {
    return 1 - Math.pow(1 - progresso, 3);
}

function escreverValor(elemento, valor) {
    const casasDecimais = Number(elemento.dataset.casas || 0);
    const sufixo = elemento.dataset.sufixo || "";

    elemento.textContent = `${valor.toFixed(casasDecimais)}${sufixo}`;
}

function animarContador(elemento) {
    const valorFinal = Number(elemento.dataset.contador);
    const momentoInicial = performance.now();

    function atualizarQuadro(momentoAtual) {
        const progresso = Math.min((momentoAtual - momentoInicial) / DURACAO_DOS_CONTADORES, 1);

        escreverValor(elemento, valorFinal * suavizarSaida(progresso));

        if (progresso < 1) {
            requestAnimationFrame(atualizarQuadro);
        }
    }

    requestAnimationFrame(atualizarQuadro);
}

function iniciarContadores() {
    if (usuarioPrefereMenosMovimento()) {
        return;
    }

    const contadores = document.querySelectorAll("[data-contador]");

    contadores.forEach((contador) => escreverValor(contador, 0));

    setTimeout(() => {
        contadores.forEach(animarContador);
    }, ATRASO_DOS_CONTADORES);
}

iniciarMenu();
iniciarParallax();
iniciarContadores();
