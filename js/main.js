// スクロールアニメーション（ギャラリー）
document.addEventListener("DOMContentLoaded", () => {
  if (!window.gsap || !window.ScrollTrigger) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll(".gallery__item").forEach((item) => {
    const image = item.querySelector("img");

    gsap
      .timeline({
        scrollTrigger: {
          trigger: item,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      })
      .fromTo(image, { scale: 0.65 }, { scale: 1, duration: 1, ease: "none" })
      .to(image, {
        scale: 0.65,
        duration: 1,
        ease: "none",
      });
  });
});
// スクロールアニメーション（トップページ）
// Swiperとは独立して動くように、先に登録する
document.addEventListener("DOMContentLoaded", () => {
  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length || !("IntersectionObserver" in window)) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) return;

  const show = (element) => {
    element.classList.add("is-visible");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          show(entry.target);
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      rootMargin: "0px",
      threshold: 0,
    },
  );

  targets.forEach((element) => {
    element.classList.add("reveal-ready");
    observer.observe(element);
    element.addEventListener("focusin", () => show(element));
  });

  // 閲覧中に「動きを減らす」に切り替えた場合も全て表示
  reducedMotion.addEventListener?.("change", (event) => {
    if (event.matches) {
      targets.forEach(show);
      observer.disconnect();
    }
  });
});

const myDelay = 7000;
let timer;

const switchAnimation = () => {
  clearTimeout(timer);
  let activeSlide = document.querySelectorAll(".mv02 .swiper-slide-active");
  for (let i = 0; i < activeSlide.length; i++) {
    activeSlide[i].classList.remove("anm-finished");
    activeSlide[i].classList.add("anm-started");
  }
  timer = setTimeout(() => {
    for (let i = 0; i < activeSlide.length; i++) {
      activeSlide[i].classList.remove("anm-started");
      activeSlide[i].classList.add("anm-finished");
    }
  }, myDelay - 1000);
};

const finishAnimation = () => {
  let activeSlide = document.querySelectorAll(
    ".mv02 .swiper-slide.anm-started",
  );
  for (let i = 0; i < activeSlide.length; i++) {
    activeSlide[i].classList.remove("anm-started");
    activeSlide[i].classList.add("anm-finished");
  }
};

// MV：最初の画像とフォントの読み込み後に開始
const initMV = async () => {
  const mv = document.querySelector(".mv02 .swiper");
  if (!mv || typeof Swiper === "undefined") return;

  const firstImage = mv.querySelector(".swiper-slide .slide-media img");

  let waitTimer;

  await Promise.race([
    Promise.allSettled([firstImage?.decode?.(), document.fonts?.ready]),
    new Promise((resolve) => {
      waitTimer = setTimeout(resolve, 2500);
    }),
  ]);

  clearTimeout(waitTimer);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      new Swiper(mv, {
        effect: "fade",

        fadeEffect: {
          crossFade: true,
        },

        loop: true,
        loopAdditionalSlides: 1,
        speed: 2000,
        runCallbacksOnInit: false,

        autoplay: {
          delay: myDelay,
          disableOnInteraction: false,
          waitForTransition: false,
        },

        followFinger: false,

        pagination: {
          el: ".mv02 .swiper-pagination",
          clickable: true,
        },

        on: {
          init: () => {
            switchAnimation();
          },

          slideChange: () => {
            finishAnimation();
          },

          slideChangeTransitionStart: () => {
            switchAnimation();
          },
        },
      });
    });
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMV, {
    once: true,
  });
} else {
  initMV();
}
const slideLength = document.querySelectorAll(
  ".gallery03 .swiper-a .swiper-slide",
).length;

const params = {
  slidesPerView: "auto",
  loop: true,
  loopedSlides: slideLength,
  speed: 6000,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },
  freeMode: {
    enabled: true,
    momentum: false,
  },
  grabCursor: true,
};

const initSwiper = () => {
  const mySwiper_a = new Swiper(".gallery03 .swiper-a", {
    ...params,
    on: {
      touchEnd: (swiper) => {
        swiper.slideTo(swiper.activeIndex + 1);
      },
    },
  });

  const mySwiper_b = new Swiper(".gallery03 .swiper-b", {
    ...params,
    autoplay: {
      ...params.autoplay,
      reverseDirection: true,
    },
    on: {
      touchEnd: (swiper) => {
        swiper.slideTo(swiper.activeIndex - 1);
      },
    },
  });
};

window.addEventListener("load", function () {
  initSwiper();
});
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#contact form");
  if (!form) return;
  const inputs = form.querySelectorAll("input[type=text], textarea");
  const checkbox = document.querySelector("#agree");
  const submitBtn = form.querySelector(".contact-btn_send");

  // 入力リアルタイムチェック
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const error = input.nextElementSibling;
      if (input.value.trim() !== "") {
        error.style.display = "none";
      }
    });
  });

  // チェックボックスのリアルタイムチェック
  checkbox.addEventListener("change", () => {
    const error = checkbox.nextElementSibling.nextElementSibling;
    if (checkbox.checked) {
      error.style.display = "none";
    }
  });

  // 送信時バリデーション
  form.addEventListener("submit", function (e) {
    let isValid = true;

    inputs.forEach((input) => {
      const error = input.nextElementSibling;
      if (input.value.trim() === "") {
        error.textContent = "この項目は必須です。";
        error.style.display = "block";
        isValid = false;
      }
    });

    if (!checkbox.checked) {
      const error = checkbox.nextElementSibling.nextElementSibling;
      error.textContent = "同意が必要です。";
      error.style.display = "block";
      isValid = false;
    }

    if (!isValid) {
      e.preventDefault(); // 送信キャンセル
    }
  });
});

//ハンバーガーメニューの制御
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const menu = document.querySelector(".menu");

  if (!hamburger || !menu) return;

  const setMenu = (isOpen) => {
    hamburger.classList.toggle("active", isOpen);
    menu.classList.toggle("open", isOpen);
    menu.inert = !isOpen;
    hamburger.setAttribute("aria-expanded", String(isOpen));
  };

  hamburger.addEventListener("click", () => {
    setMenu(!menu.classList.contains("open"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  window
    .matchMedia("(max-width: 768px)")
    .addEventListener("change", () => setMenu(false));
});
// Company：スクロールに連動する画像拡大
document.addEventListener("DOMContentLoaded", () => {
  const visual = document.querySelector(".company-visual");

  if (!visual || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const stage = visual.querySelector(".company-visual__stage");
  const main = visual.querySelector(".company-visual__main");
  const left = visual.querySelector(".company-visual__side--left");
  const right = visual.querySelector(".company-visual__side--right");
  const far = visual.querySelector(".company-visual__side--far");

  if (!stage || !main || !left || !right || !far) return;

  const mm = gsap.matchMedia();

  mm.add(
    {
      desktop: "(min-width: 768px)",
      mobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { mobile, reduceMotion } = context.conditions;

      if (reduceMotion) return;

      visual.classList.add("is-animated");

      // PC・SPそれぞれの初期位置
      gsap.set(main, {
        top: "8%",
        left: mobile ? "24%" : "29.5%",
        width: mobile ? "52%" : "35%",
        height: "83%",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage,

          start: () => {
            const header = document.querySelector(".page_header");
            const height = header ? header.offsetHeight : 0;
            return `top ${height}px`;
          },

          end: () => "+=" + window.innerHeight * (mobile ? 0.4 : 0.65),

          scrub: mobile ? 0.6 : 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // メイン画像を全面に拡大
      timeline.to(
        main,
        {
          top: "0%",
          left: "0%",
          width: "100%",
          height: "100%",
          ease: "none",
        },
        0,
      );

      // 左の写真
      timeline.to(
        left,
        {
          xPercent: -100,
          opacity: 0,
          ease: "none",
        },
        0,
      );

      // 右の写真
      timeline.to(
        [right, far],
        {
          xPercent: 120,
          opacity: 0,
          ease: "none",
        },
        0,
      );

      return () => {
        visual.classList.remove("is-animated");
      };
    },
  );
});
