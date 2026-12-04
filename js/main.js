const approachSwiper = new Swiper('.approach .swiper', {
    loop: true,
    speed: 800,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.approach .swiper-pagination', clickable: true },
});