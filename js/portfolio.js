const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const links = document.querySelectorAll(".nav-link");

burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  nav.classList.toggle("active");

  document.body.style.overflow = nav.classList.contains("active")
    ? "hidden"
    : "";
});


links.forEach(link => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    nav.classList.remove("active");
    document.body.style.overflow = "";
  });
});