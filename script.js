document.addEventListener("DOMContentLoaded", function () {

    const header = document.querySelector(".header");
    const hero = document.querySelector("#inicio");

    function actualizarNavbar() {
        const heroHeight = hero.getBoundingClientRect().height;

        if (window.scrollY >= heroHeight) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", actualizarNavbar);
    window.addEventListener("resize", actualizarNavbar);

    actualizarNavbar();

});
