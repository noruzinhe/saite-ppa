/* ==========================================================
   MUSEU DIGITAL - RIO DE CONTAS
   Galeria: carrossel, mural, modal e menu
   ========================================================== */

/* ---------- 1. LISTA DE FOTOS ----------
   Para adicionar uma foto nova: coloque o arquivo na pasta "fotos"
   e escreva o nome dele na lista "arquivos" abaixo.
   Todas aparecem no carrossel e no mural.

   Para dar título/descrição a uma foto específica, use "detalhes"
   (a chave é o nome do arquivo).                                    */
const arquivos = [
    "IMG-20260821-WA0001.jpg",
    "IMG-20260821-WA0009.jpg",
    "IMG-20260821-WA0021.jpg",
    "IMG-20260821-WA0023.jpg",
    "IMG-20260821-WA0026.jpg",
    "IMG-20260821-WA0028.jpg",
    "IMG-20260821-WA0029.jpg",
    "IMG-20260821-WA0066.jpg",
    "IMG-20260821-WA0067.jpg",
    "IMG-20260828-WA0004.jpg",
    "IMG-20260918-WA0005.jpg",
    "IMG-20260918-WA0006.jpg",
    "IMG-20260918-WA0007.jpg",
    "IMG-20260918-WA0008.jpg",
    "IMG-20260918-WA0009.jpg",
    "IMG-20260918-WA0011.jpg",
    "IMG-20260918-WA0012.jpg",
    "IMG-20260918-WA0013.jpg",
    "IMG-20260918-WA0014.jpg",
    "IMG-20260918-WA0015.jpg",
    "ba33210.jpg",
    "ba33211.jpg",
    "ba33213.jpg",
    "ba33214.jpg",
    "ba33217.jpg",
    "foto-rio_de_contas.png",
    "foto_1.webp",
    "foto_10.jpg",
    "foto_2.webp",
    "foto_3.webp",
    "foto_4.jpeg",
    "foto_5.jpg",
    "foto_6.jpg",
    "foto_7.jpg",
    "foto_8.webp",
    "foto_9.jpg",
    "fotos1.jpeg",
    "fotos2.jpeg",
    "fotos3.jpeg",
    "fotos4.jpeg",
    "fotos5.jpeg",
    "fotos6.jpeg",
    "fotos7.jpeg",
    "fotos8.jpeg",
    "fotos9.jpeg"
];

const detalhes = {
    "foto_6.jpg": { titulo: "Rio de Contas em Ubaitaba" },
    "foto_9.jpg": { titulo: "Mata ciliar" },
    "foto_3.webp": { titulo: "Ponte sobre o rio" }
};

const formatos = ["wide", "tall", "square"]; // varia o tamanho no mural

const fotos = arquivos.map((arquivo, i) => {
    const extra = detalhes[arquivo] || {};
    return {
        src: "fotos/" + arquivo,
        titulo: extra.titulo || "Registro " + (i + 1),
        fotografo: extra.fotografo || "Nome do fotógrafo",
        local: extra.local || "Ubaitaba, BA",
        data: extra.data || "2026",
        descricao: extra.descricao || "",
        formato: extra.formato || formatos[i % formatos.length],
        destaque: true
    };
});

/* ---------- 2. MENU (hambúrguer no celular) ---------- */
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");

if (navToggle && navLinks) {
    function alternarMenu(abrir) {
        const aberto = navLinks.classList.toggle("is-open", abrir);
        navToggle.setAttribute("aria-expanded", aberto);
        const rotulo = navToggle.querySelector(".sr-only");
        if (rotulo) rotulo.textContent = aberto ? "Fechar menu" : "Abrir menu";
    }

    navToggle.addEventListener("click", () => alternarMenu());

    // fecha ao clicar num link, ao apertar Esc ou ao clicar fora
    navLinks.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => alternarMenu(false));
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape") alternarMenu(false);
    });
    document.addEventListener("click", e => {
        if (!e.target.closest(".site-nav")) alternarMenu(false);
    });
}

/* ---------- 3. ANO NO RODAPÉ ---------- */
document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
});

/* ---------- 4. MODAL ---------- */
const modal = document.querySelector("[data-photo-modal]");
let ultimoFoco = null;

function abrirModal(foto) {
    if (!modal) return;
    modal.querySelector("[data-modal-img]").src = foto.src;
    modal.querySelector("[data-modal-img]").alt = foto.titulo;
    modal.querySelector("[data-modal-title]").textContent = foto.titulo;
    modal.querySelector("[data-modal-fotografo]").textContent = foto.fotografo;
    modal.querySelector("[data-modal-local]").textContent = foto.local;
    modal.querySelector("[data-modal-data]").textContent = foto.data;
    const desc = modal.querySelector("[data-modal-descricao]");
    desc.textContent = foto.descricao;
    desc.hidden = !foto.descricao; // esconde se não tiver descrição

    ultimoFoco = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".photo-modal__close").focus();
}

function fecharModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
}

if (modal) {
    modal.querySelectorAll("[data-modal-close]").forEach(btn => {
        btn.addEventListener("click", fecharModal);
    });
}

/* ---------- 5. CARROSSEL ---------- */
const track = document.querySelector("[data-carousel-track]");
const dotsBox = document.querySelector("[data-carousel-dots]");
const carousel = document.querySelector("[data-carousel]");
const fotosCarrossel = fotos;
let atual = 0;
let autoplay = null;

function montarCarrossel() {
    if (!track || fotosCarrossel.length === 0) return;

    fotosCarrossel.forEach((foto, i) => {
        // slide
        const slide = document.createElement("div");
        slide.className = "carousel__slide";
        slide.innerHTML = `
            <img src="${foto.src}" alt="${foto.titulo}" ${i > 0 ? 'loading="lazy"' : ""}>
            <div class="carousel__caption">${foto.titulo}</div>
        `;
        track.appendChild(slide);

        // bolinha
        const dot = document.createElement("button");
        dot.className = "carousel__dot";
        dot.setAttribute("aria-label", `Ir para a foto ${i + 1}`);
        dot.addEventListener("click", () => irPara(i));
        dotsBox.appendChild(dot);
    });

    irPara(0);
}

function irPara(indice) {
    const total = fotosCarrossel.length;
    atual = (indice + total) % total; // volta pro começo/fim
    track.style.transform = `translateX(-${atual * 100}%)`;

    dotsBox.querySelectorAll(".carousel__dot").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === atual);
    });
}

function iniciarAutoplay() {
    pararAutoplay();
    autoplay = setInterval(() => irPara(atual + 1), 6000);
}

function pararAutoplay() {
    clearInterval(autoplay);
}

if (carousel) {
    document.querySelector("[data-carousel-prev]").addEventListener("click", () => irPara(atual - 1));
    document.querySelector("[data-carousel-next]").addEventListener("click", () => irPara(atual + 1));

    // lupa: abre as informações da foto que está aparecendo
    document.querySelector("[data-lupa]").addEventListener("click", () => {
        abrirModal(fotosCarrossel[atual]);
    });

    // pausa quando o mouse está em cima
    carousel.addEventListener("mouseenter", pararAutoplay);
    carousel.addEventListener("mouseleave", iniciarAutoplay);

    // arrastar com o dedo no celular
    let inicioX = 0;
    carousel.addEventListener("touchstart", e => {
        inicioX = e.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener("touchend", e => {
        const diferenca = e.changedTouches[0].clientX - inicioX;
        if (Math.abs(diferenca) > 50) irPara(diferenca < 0 ? atual + 1 : atual - 1);
    });

    montarCarrossel();
    iniciarAutoplay();
}

/* ---------- 6. MURAL ---------- */
const mural = document.querySelector("[data-mural]");

if (mural) {
    fotos.forEach(foto => {
        const item = document.createElement("button");
        item.className = `mural__item mural__item--${foto.formato || "square"}`;
        item.setAttribute("aria-label", `Ver informações: ${foto.titulo}`);
        item.style.border = "none";
        item.style.padding = "0";
        item.style.width = "100%";
        item.style.background = "none";
        item.innerHTML = `<img src="${foto.src}" alt="${foto.titulo}" loading="lazy">`;
        item.addEventListener("click", () => abrirModal(foto));
        mural.appendChild(item);
    });

    // animação de entrada quando a foto aparece na tela
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("is-visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15 });

    mural.querySelectorAll(".mural__item").forEach(item => observador.observe(item));
}

/* ---------- 7. TECLADO ---------- */
document.addEventListener("keydown", e => {
    if (e.key === "Escape") fecharModal();

    // setas só mexem no carrossel se o modal estiver fechado
    if (modal && modal.hidden && carousel) {
        if (e.key === "ArrowLeft") irPara(atual - 1);
        if (e.key === "ArrowRight") irPara(atual + 1);
    }
});