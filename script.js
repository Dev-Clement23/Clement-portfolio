// Sticky Navbar Background on Scroll
window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

const scrollElements = document.querySelectorAll(".animate-on-scroll");

const elementInView = (el, dividend = 1) => {
  const elementTop = el.getBoundingClientRect().top;
  return elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend;
};

const displayScrollElement = (element) => {
  element.classList.add("animate");

  // Animate skill bars after 0.5s
  const fills = element.querySelectorAll(".skill-fill");
  fills.forEach((fill) => {
    setTimeout(() => {
      if (fill.classList.contains("html-fill")) fill.style.width = "95%";
      if (fill.classList.contains("css-fill")) fill.style.width = "90%";
      if (fill.classList.contains("js-fill")) fill.style.width = "65%";
      if (fill.classList.contains("react-fill")) fill.style.width = "20%";
      if (fill.classList.contains("Bootstrap-fill")) fill.style.width = "88%";
    }, 500);
  });
};

const handleScrollAnimation = () => {
  scrollElements.forEach((el) => {
    if (elementInView(el, 1.25)) {
      displayScrollElement(el);
    }
  });
};

window.addEventListener("scroll", handleScrollAnimation);


// Animate Services section on scroll
const servicesSection = document.querySelector('#services');

window.addEventListener('scroll', () => {
  const sectionPos = servicesSection.getBoundingClientRect().top;
  const screenPos = window.innerHeight / 1.3;
  
  if (sectionPos < screenPos) {
    servicesSection.classList.add('visible');
  }
});


  window.addEventListener("scroll", function() {
    const contact = document.getElementById("contact");
    const rect = contact.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    if (rect.top < windowHeight - 100) {
      contact.classList.add("visible");
    }
  });


