const dropmenu = document.querySelectorAll("nav ul li");

dropmenu.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    const dropdown = item.querySelector(".dropdown");
    if (dropdown) {
      dropdown.style.display = "flex";
    }
  });

  item.addEventListener("mouseleave", () => {
    const dropdown = item.querySelector(".dropdown");
    if (dropdown) {
      dropdown.style.display = "none";
    }
  });
});

const slide = document.querySelectorAll(".slide");
let currentSlide = 0;
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");

function showSlide(index) {
  slide.forEach((slides) => slides.classList.remove("active"));
  slide[index].classList.add("active");
}
prevButton.addEventListener("click", () => {
  currentSlide--;
  if (currentSlide < 0) {
    currentSlide = slide.length - 1;
  }
  showSlide(currentSlide);
});
nextButton.addEventListener("click", () => {
  currentSlide++;
  if (currentSlide >= slide.length) {
    currentSlide = 0;
  }
  showSlide(currentSlide);
});
setInterval(() => {
  currentSlide++;
  if (currentSlide >= slide.length) {
    currentSlide = 0;
  }
  showSlide(currentSlide);
}, 5000);