const myDelay = 7000;
let timer;

const switchAnimation = () => {
  clearTimeout(timer);
  let activeSlide = document.querySelectorAll(
    ".mv02 .swiper-slide[class*=-active]",
  );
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

const mySwiper = new Swiper(".mv02 .swiper", {
  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },
  loop: true,
  loopAdditionalSlides: 1,
  speed: 2000,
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
    slideChange: () => {
      finishAnimation();
    },
    slideChangeTransitionStart: () => {
      switchAnimation();
    },
  },
});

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

$(function () {
  $(".hamburger").click(function () {
    // メニューの開閉状態を切り替える
    $(".menu").toggleClass("open");

    // ハンバーガーボタンのアクティブクラスを切り替えて三本線をバツにする
    $(this).toggleClass("active");
  });
});
