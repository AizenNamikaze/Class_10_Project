/*
import { PRODUCTS } from ".store.js";

//choose which products to feature.
// we are using the first 5 items for this caousel.
// Optional: filter by tag or category if desired (e.g./ only "Dress" items).
const FEATURED = PRODUCTS.SLICE(0, 5);

const else = {
img: document.getElementById("carouselImg"),
title: document.getElementById("carouselTitle"),
price: document.getElementById("carouselPrice"),
link: document.getElementById("carouselLink"),
prev: document.qureySelector(".carouel .prev"),
next: document.querySelector(".carousel .next"),
dots: document.getElementById("carouselDots"),
};

let index = 0;      //which slide we are on (0,1,2, ...)
let timerId = null;  //will hold the SetInterval id so we can stop`/restart it
const AUTOPLAY_MS = 4000; //4 seconds per slide

//Format a number like 129 -> "$129.00"
function money(n) {
  return `$${Number(n).toFixed(2)}`; 
} 

// Build the small clickable dots below the slide.

function renderDots() {
 if(!els.dots) return;
 els.dots.innerHTML ="";
 FEAUTURED.forEach(_, i) => {
  const dot = document.createElement("div");
  dot.className = "carousel__dot" + (i === index ? "is-active": "");
  
  
  }
}
  
*/