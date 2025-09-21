(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {
            console.warn();
        };
        new Swiper(".main-swiper", {
            loop: true,
            autoplay: {
                delay: 5e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            speed: 1500,
            spaceBetween: 10,
            breakpoints: {
                320: {
                    speed: 800
                },
                577: {
                    speed: 1500
                }
            }
        });
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {};
        console.warn = function() {};
        new Swiper(".company-income-swiper", {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 10,
            autoplay: {
                delay: 4e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination2",
                clickable: true
            },
            speed: 1e3,
            breakpoints: {
                320: {
                    speed: 800
                },
                577: {
                    speed: 1e3
                }
            }
        });
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {};
        console.warn = function() {};
        new Swiper(".our-companies-slider__list", {
            loop: true,
            slidesPerView: 3,
            spaceBetween: 20,
            autoplay: {
                delay: 4e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination3",
                clickable: true
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },
            speed: 1200,
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 10,
                    speed: 800
                },
                576: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                    speed: 1e3
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                    speed: 1200
                }
            }
        });
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const menuItems = document.querySelectorAll(".menu-item.has-submenu");
        menuItems.forEach((item => {
            item.addEventListener("click", (e => {
                e.stopPropagation();
                menuItems.forEach((i => {
                    if (i !== item) i.classList.remove("active");
                }));
                item.classList.toggle("active");
            }));
        }));
        document.addEventListener("click", (() => {
            menuItems.forEach((item => item.classList.remove("active")));
        }));
        document.addEventListener("click", (e => {
            if (!e.target.closest(".menu-item.has-submenu")) document.querySelectorAll(".menu-item.has-submenu").forEach((item => {
                item.classList.remove("active");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const burger = document.querySelector(".burger-menu");
        const menu = document.querySelector(".menu");
        burger.addEventListener("click", (e => {
            e.preventDefault();
            burger.classList.toggle("active");
            menu.classList.toggle("active");
            document.body.classList.toggle("no-scroll");
        }));
        links.forEach((link => {
            link.addEventListener("click", (() => {
                burger.classList.remove("active");
                menu.classList.remove("active");
                document.body.classList.remove("no-scroll");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        console.error = function() {
            console.warn();
        };
        new Swiper(".cta__blocks", {
            loop: true,
            direction: "vertical",
            autoplay: {
                delay: 5e3,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            speed: 1e3,
            mousewheel: true
        });
    }));
    window["FLS"] = true;
})();