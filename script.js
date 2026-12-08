    const menuButton =
    document.getElementById("menuButton");

const navigation =
    document.getElementById("navigation");



/* =========================================================
   FUNÇÃO PARA FECHAR O MENU
========================================================= */

const mobileMenu = window.matchMedia("(max-width: 900px)");

function closeMenu() {

    navigation.inert = mobileMenu.matches;
    menuButton.setAttribute("aria-label", "Abrir menu");

    navigation.classList.remove("open");

    menuButton.classList.remove("active");

    document.body.classList.remove("menu-open");

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

}



/* =========================================================
   ABRIR / FECHAR MENU MOBILE
========================================================= */

menuButton.addEventListener(
    "click",
    () => {

        const menuIsOpen =
            navigation.classList.toggle("open");


        navigation.inert = !menuIsOpen && mobileMenu.matches;
        menuButton.setAttribute("aria-label", menuIsOpen ? "Fechar menu" : "Abrir menu");
        if (menuIsOpen) navigation.querySelector("a").focus({ preventScroll: true });

        menuButton.classList.toggle(
            "active",
            menuIsOpen
        );


        document.body.classList.toggle(
            "menu-open",
            menuIsOpen
        );


        menuButton.setAttribute(
            "aria-expanded",
            menuIsOpen
        );

    }
);



/* =========================================================
   FECHAR MENU AO CLICAR EM UM LINK
========================================================= */

const navigationLinks =
    navigation.querySelectorAll("a");


navigationLinks.forEach((link) => {

    link.addEventListener(
        "click",
        () => {

            closeMenu();

        }
    );
});

closeMenu();
mobileMenu.addEventListener("change", closeMenu);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
        closeMenu();
        menuButton.focus({ preventScroll: true });
    }
});