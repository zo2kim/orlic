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
// MARQUEE: 화면 너비에 맞춰 복제해서 끊김 없이 반복
(function () {
    const track = document.querySelector('.marquee-track');
    if (!track) return;

    const original = track.querySelector('.marquee-list');
    const baseHTML = original.innerHTML;
    const SPEED = 70;          // 초당 이동 거리(px), 클수록 빠름
    let builtFor = 0;          // 마지막으로 만든 화면 너비

    function build() {
        if (window.innerWidth <= builtFor) return;   // 더 넓어졌을 때만 다시 만듦
        builtFor = window.innerWidth;

        // 1) 기본 한 쌍의 너비 측정
        track.innerHTML = '';
        const probe = original.cloneNode(true);
        track.appendChild(probe);
        const unit = probe.offsetWidth;
        track.innerHTML = '';

        // 2) 절반이 화면보다 넓어지도록 반복 횟수 계산
        const repeat = Math.ceil(window.innerWidth / unit) + 1;
        const html = baseHTML.repeat(repeat);

        // 3) 똑같은 묶음 2개 (translateX(-50%)로 이음새 없이 반복)
        for (let i = 0; i < 2; i++) {
            const ul = document.createElement('ul');
            ul.className = 'marquee-list';
            ul.innerHTML = html;
            track.appendChild(ul);
        }

        // 4) 속도를 일정하게 (이동 거리 ÷ 속도)
        track.style.animationDuration = (track.firstElementChild.offsetWidth / SPEED) + 's';
    }

    // 폰트가 로드된 뒤에 측정해야 너비가 정확함
    document.fonts.ready.then(build);
    window.addEventListener('resize', build);
})();
// APPROACH 슬라이드
if (typeof Swiper !== 'undefined' && document.querySelector('.approach-swiper')) {
    new Swiper('.approach-swiper', {
        loop: true,
        speed: 600,
        pagination: {
            el: '.approach .swiper-pagination',
            type: 'progressbar',
        },
        navigation: {
            prevEl: '.approach .btn-prev',
            nextEl: '.approach .btn-next',
        },
    });
}
// MOMENTS 슬라이드
(function () {
    const el = document.querySelector('.moments-swiper');
    if (typeof Swiper === 'undefined' || !el) return;

    const count = el.querySelectorAll('.swiper-slide').length;

    new Swiper(el, {
        slidesPerView: 2,                 // 768px 이하: 2개
        spaceBetween: 20,
        loop: count > 4,                  // 이미지가 4개 넘을 때만 무한 반복
        rewind: count <= 4,               // 4개 이하면 끝에서 처음으로 되돌아감
        autoplay: {
            delay: 5000,
            disableOnInteraction: true,
        },
        breakpoints: {
            769:  { slidesPerView: 3 },   // 769~1320px: 3개
            1321: { slidesPerView: 4 },   // 1321px 이상: 4개
        }
    });
})();
// 언어 선택: 클릭하면 열고, 바깥을 클릭하거나 Esc를 누르면 닫기
(function () {
    const lang = document.querySelector('.header .lang');
    if (!lang) return;

    const btn = lang.querySelector('button');

    function setOpen(open) {
        lang.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open);
    }

    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!lang.classList.contains('is-open'));
    });

    document.addEventListener('click', function (e) {
        if (!lang.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });
})();