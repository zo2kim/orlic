var swiper = new Swiper('.main4_slide_wrap > .m4_slide', {
    slidesPerView: 2,          // 768px 이하: 2개
    effect: 'slide',
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 5000,
        disableOnInteraction: true,
    },
    breakpoints: {
        769:  { slidesPerView: 3 },   // 769~1320px: 3개
        1321: { slidesPerView: 4 },   // 1321px 이상: 4개
    }
});
// 헤더: 스크롤하면 색상 변경
const header = document.querySelector('.header');

function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();   // 새로고침했을 때 스크롤 위치가 중간이어도 맞게 적용
