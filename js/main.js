document.addEventListener('DOMContentLoaded', () => {
    const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        loop: false,
        keyboard: true,
        spaceBetween: 32,
        freeMode: true,
        breakpoints: {
            0: {
                slidesPerView: 1,
                width: 300
            },
            900: {
                slidesPerView: 3,
                spaceBetween: 20,
                width: null,
            },
            1500: {
                slidesPerView: 4,
                width: null
            }
        }
    })

    window.addEventListener('resize', (e) => {
        if(e.target.innerWidth === 900) {
            swiper.update()
            swiper.updateSize()
            swiper.updateProgress()
            swiper.updateSlides()
        }
    })
})
