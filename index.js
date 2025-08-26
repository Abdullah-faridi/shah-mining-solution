import "./styles.css";
import { loadHome } from "./home.js";
import loadAllProducts from "./products";
import { loadAbout } from "./about.js";


function initSlider(main) {
  const slideContainer = main.querySelector(".slide-container");
  const slides = main.querySelectorAll(".slide");
  const leftBtn = main.querySelector(".arrow.left");
  const rightBtn = main.querySelector(".arrow.right");

  if (!slideContainer || !slides.length || !leftBtn || !rightBtn) return;

  let currentIndex = 0;
  let slideInterval;
  function showSlide(index) {
    slideContainer.style.transform = `translateX(-${index * 100}%)`;
  }
  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 3000); 
  }
  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }


  rightBtn.addEventListener("click", () => {
    nextSlide();
    resetAutoSlide();
  });

  leftBtn.addEventListener("click", () => {
    prevSlide();
    resetAutoSlide();
  });

  startAutoSlide();
}

function init() {
  const main = document.querySelector("main");

  loadHome(main);
  initSlider(main);

  const homeLink = document.querySelector("a[data-page='home']");
  if (homeLink) {
    homeLink.addEventListener("click", (e) => {
      e.preventDefault();
      loadHome(main);
      initSlider(main);
    });
  }

 
  const allProductsLink = document.querySelector("a[data-page='products']");
  if (allProductsLink) {
    allProductsLink.addEventListener("click", (e) => {
      e.preventDefault();
      loadAllProducts(main);
    });
  }


  const aboutLink = document.querySelector("a[data-page='about']");
  if (aboutLink) {
    aboutLink.addEventListener("click", (e) => {
      e.preventDefault();
      loadAbout(main);  
    });
  }
}


document.addEventListener("DOMContentLoaded", init);


