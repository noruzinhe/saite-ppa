/* ==========================================================
   MUSEU DIGITAL - RIO DE CONTAS
   Galeria: carrossel, mural, modal e menu
   ========================================================== */

/* ---------- 1. LISTA DE FOTOS ----------
   Para adicionar uma foto, copie um bloco { ... } e mude os dados.
   formato: "square" (quadrada), "tall" (em pé) ou "wide" (deitada)
   destaque: true = aparece no carrossel lá em cima               */
const fotos = [
    {
        src: "fotos/foto_6.jpg",
        titulo: "Rio de Contas em Ubaitaba",
        fotografo: "Nome do fotógrafo",
        local: "Ubaitaba, BA",
        data: "Dezembro de 2026",
        descricao: "Escreva aqui uma descrição da foto.",
        formato: "wide",
        destaque: true
    },
    {
        src: "fotos/foto_9.jpg",
        titulo: "Mata ciliar",
        fotografo: "Nome do fotógrafo",
        local: "Ubaitaba, BA",
        data: "Dezembro de 2026",
        descricao: "Escreva aqui uma descrição da foto.",
        formato: "tall",
        destaque: true
    },
    {
        src: "fotos/foto_3.webp",
        titulo: "Ponte sobre o rio",
        fotografo: "Nome do fotógrafo",
        local: "Ubaitaba, BA",
        data: "Dezembro de 2026",
        descricao: "Escreva aqui uma descrição da foto.",
        formato: "square",
        destaque: false
    }
];

/* ---------- 2. MENU (hambúrguer no celular) ---------- */
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        const aberto = navLinks.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", aberto);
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
    modal.querySelector("[data-modal-descricao]").textContent = foto.descricao;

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

        (function () {
            var modal = document.getElementById('profModal');
            var lastBtn = null;
            function open(btn) {
                lastBtn = btn;
                document.getElementById('profModalTitle').textContent = btn.dataset.nome;
                document.getElementById('profModalFuncao').textContent = btn.dataset.funcao;
                document.getElementById('profModalBio').textContent = btn.dataset.bio;
                modal.hidden = false;
                modal.querySelector('.photo-modal__close').focus();
            }
            function close() {
                modal.hidden = true;
                if (lastBtn) lastBtn.focus();
            }
            document.querySelectorAll('.prof-card').forEach(function (b) {
                b.addEventListener('click', function () { open(b); });
            });
            modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
                el.addEventListener('click', close);
            });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && !modal.hidden) close();
            });
            document.querySelectorAll('[data-year]').forEach(function (el) {
                el.textContent = new Date().getFullYear();
            });
        })();
