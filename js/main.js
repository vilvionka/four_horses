(() => {
  const swiper = new Swiper('.swiper', {
    slidesPerView: '1',
    spaceBetween: 20,
    pagination: {
      el: '.swiper__pagination-participants',
      type: 'fraction',
    },
    navigation: {
      nextEl: ".arrows__right-participants",
      prevEl: ".arrows__left-participants",
    },
    breakpoints: {
      1300: {
        spaceBetween: 20,
        slidesPerView: '3',
      },
      750: {
        spaceBetween: 20,
        slidesPerView: '2',
      }
    },
  });

})();



let stagesSwiper = null;

function handleStagesSlider() {
  const windowWidth = window.innerWidth;

  if (windowWidth <= 560) {
    if (!stagesSwiper) {
      stagesSwiper = new Swiper('.stages__body', {
        wrapperClass: 'stages__body-wrapper',
        slideClass: 'stages__body-item',
        slidesPerView: 1,
        spaceBetween: 20,
        navigation: {
          nextEl: '.arrows__right-stages',
          prevEl: '.arrows__left-stages',
          disabledClass: 'arrows__disabled'
        },

        pagination: {
          el: '.swiper__pagination-stages',
          clickable: true,
          bulletClass: 'stages-bullet',
          bulletActiveClass: 'stages-bullet-active'
        },
      });
    }
  } else {
    if (stagesSwiper) {
      stagesSwiper.destroy(true, true);
      stagesSwiper = null;
    }
  }
}

window.addEventListener('load', handleStagesSlider);
window.addEventListener('resize', handleStagesSlider);
