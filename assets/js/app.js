const sidebar = document.getElementById("sidebar");
const toggle = document.getElementById("toggle");
const main = document.querySelector(".main");

toggle.onclick = () => {
    sidebar.classList.toggle("collapsed");
    main.classList.toggle("expand");
};
