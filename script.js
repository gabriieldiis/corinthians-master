const video = document.querySelector("#scroll-video");
const videoSection = document.querySelector(".video-section");

const idolsSection = document.querySelector(".idols-section");
const idolsSticky = document.querySelector(".idols-sticky");
const idolsViewport = document.querySelector(".idols-viewport");
const idolsTrack = document.querySelector(".idols-track");
const idolsProgress = document.querySelector(".idols-progress span");

gsap.registerPlugin(ScrollTrigger);


/* ======================================================
   CONFIGURAÇÕES
====================================================== */

const VIDEO_SCROLL_DISTANCE = 2500;


/* ======================================================
   VÍDEO CONTROLADO PELO SCROLL
====================================================== */

const waitForVideoMetadata = () => {
  if (!video) {
    return Promise.resolve();
  }

  if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    video.addEventListener("loadedmetadata", resolve, {
      once: true
    });
  });
};


const waitForFirstFrame = () => {
  if (!video) {
    return Promise.resolve();
  }

  if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {

    const done = () => {
      video.removeEventListener("loadeddata", done);
      video.removeEventListener("canplay", done);

      resolve();
    };

    video.addEventListener("loadeddata", done, {
      once: true
    });

    video.addEventListener("canplay", done, {
      once: true
    });

  });
};


/* ======================================================
   CRIA O SCROLL DO VÍDEO
====================================================== */

const createVideoScroll = () => {

  if (!video || !videoSection) {
    return;
  }

  const duration = video.duration;

  if (!Number.isFinite(duration) || duration <= 0) {
    return;
  }

  video.pause();
  video.currentTime = 0;


  ScrollTrigger.create({

    id: "video-scroll",

    trigger: videoSection,

    start: "top top",

    end: `+=${VIDEO_SCROLL_DISTANCE}`,


    /* =========================================
       FIXA A SEÇÃO DO VÍDEO
    ========================================= */

    pin: true,

    pinSpacing: true,


    /* =========================================
       SCROLL DIRETO
    ========================================= */

    scrub: true,

    anticipatePin: 1,

    invalidateOnRefresh: true,


    /* =========================================
       CONTROLA O TEMPO DO VÍDEO
    ========================================= */

    onUpdate: (self) => {

      const progress = self.progress;

      const time = duration * progress;


      /*
       * Scroll 50%
       *
       * =
       *
       * Vídeo 50%
       */

      if (
        Math.abs(
          video.currentTime - time
        ) > 0.001
      ) {

        video.currentTime = time;

      }


      /*
       * GARANTE O PRIMEIRO FRAME
       */

      if (progress <= 0.001) {

        video.currentTime = 0;

      }


      /*
       * GARANTE O ÚLTIMO FRAME
       *
       * Isso evita a próxima seção aparecer
       * enquanto a camiseta ainda está girando.
       */

      if (progress >= 0.999) {

        video.currentTime = duration;

      }

    },


    /* =========================================
       TERMINOU A SEÇÃO
    ========================================= */

    onLeave: () => {

      video.currentTime = duration;

    },


    /* =========================================
       VOLTOU PARA A SEÇÃO
    ========================================= */

    onEnterBack: () => {

      video.currentTime = duration;

    }

  });

};


/* ======================================================
   SCROLL HORIZONTAL DOS ÍDOLOS
====================================================== */

const createIdolsHorizontalScroll = () => {

  if (
    !idolsSection ||
    !idolsSticky ||
    !idolsViewport ||
    !idolsTrack
  ) {

    return;

  }


  /* =========================================
     DISTÂNCIA HORIZONTAL
  ========================================= */

  const getDistance = () => {

    return Math.max(
      0,
      idolsTrack.scrollWidth -
      idolsViewport.clientWidth
    );

  };


  /* =========================================
     DISTÂNCIA VERTICAL NECESSÁRIA
  ========================================= */

  const getScrollDistance = () => {

    return Math.max(
      getDistance(),
      window.innerHeight * 1.1
    );

  };


  /* =========================================
     ANIMAÇÃO
  ========================================= */

  gsap.to(idolsTrack, {

    x: () => -getDistance(),

    ease: "none",


    scrollTrigger: {

      id: "idols-scroll",

      trigger: idolsSection,

      start: "top top",

      end: () =>
        `+=${getScrollDistance()}`,


      /* =====================================
         FIXA A SEÇÃO
      ===================================== */

      pin: idolsSticky,

      pinSpacing: true,


      /* =====================================
         SUAVIZA O SCROLL HORIZONTAL
      ===================================== */

      scrub: 0.75,

      anticipatePin: 1,

      invalidateOnRefresh: true,


      /* =====================================
         BARRA DE PROGRESSO
      ===================================== */

      onUpdate: (self) => {

        if (!idolsProgress) {
          return;
        }

        const progress =
          0.1 +
          self.progress * 0.9;

        idolsProgress.style.transform =
          `scaleX(${progress})`;

      }

    }

  });

};


/* ======================================================
   INICIALIZAÇÃO GERAL
====================================================== */

const initializePage = async () => {

  if (!video) {
    return;
  }


  /* =========================================
     FORÇA O CARREGAMENTO
  ========================================= */

  if (
    video.readyState ===
    HTMLMediaElement.HAVE_NOTHING
  ) {

    video.load();

  }


  /* =========================================
     ESPERA O VÍDEO
  ========================================= */

  await waitForVideoMetadata();

  await waitForFirstFrame();


  /* =========================================
     ESTADO INICIAL
  ========================================= */

  video.pause();

  video.currentTime = 0;


  /* =========================================
     IMPORTANTE:

     PRIMEIRO criamos o ScrollTrigger
     do vídeo.

     Ele cria o espaço necessário através
     do pinSpacing.

     SOMENTE DEPOIS calculamos a posição
     da seção dos ídolos.
  ========================================= */

  createVideoScroll();


  /* =========================================
     AGORA CRIA OS ÍDOLOS
  ========================================= */

  createIdolsHorizontalScroll();


  /* =========================================
     RECALCULA A PÁGINA UMA ÚNICA VEZ
  ========================================= */

  requestAnimationFrame(() => {

    ScrollTrigger.refresh();

  });

};

// quem somos

const createAboutAnimation = () => {
  const section = document.querySelector(".about-section");

  if (!section) return;

  const title = section.querySelector(".about-title");
  const subtitle = section.querySelector(".about-subtitle");
  const lines = section.querySelectorAll(".about-line");
  const description = section.querySelector(".about-description");
  const button = section.querySelector(".about-button");
  const pillars = section.querySelectorAll(".about-pillar");

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 100%",
      end: "top 25%",
      toggleActions: "play none none reverse",
    },
  });

  tl.from(title, {
    y: 40,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
  })

  .from(lines, {
    scaleX: 0,
    duration: 0.6,
    ease: "power2.out",
    transformOrigin: "center",
  }, "-=0.4")

  .from(subtitle, {
    y: 15,
    opacity: 0,
    duration: 0.45,
  }, "-=0.35")

  .from([description, button], {
    y: 25,
    opacity: 0,
    duration: 0.55,
    stagger: 0.12,
    ease: "power2.out",
  }, "-=0.2")

  .from(pillars, {
    y: 45,
    opacity: 0,
    duration: 0.65,
    stagger: 0.12,
    ease: "power3.out",
  }, "-=0.2");
};



// navbar

/* ======================================================
   NAVBAR
====================================================== */

const siteHeader = document.querySelector(".site-header");

const updateNavbar = () => {

  if (!siteHeader) {
    return;
  }

  siteHeader.classList.toggle(
    "is-scrolled",
    window.scrollY > 40
  );

};

window.addEventListener(
  "scroll",
  updateNavbar,
  {
    passive: true
  }
);

updateNavbar();

/* ======================================================
   START
====================================================== */
createAboutAnimation();
initializePage();
