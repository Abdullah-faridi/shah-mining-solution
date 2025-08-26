import img1 from "./shah-mining-image.jpg"
import img2 from "./background.jpg"
export function loadHome(main) {
  main.innerHTML = ""; 
  const heroSlider = document.createElement("section");
  heroSlider.classList.add("hero-slider");

  const leftBtn = document.createElement("button");
  leftBtn.classList.add("arrow", "left");
  leftBtn.textContent = "❮";

  const rightBtn = document.createElement("button");
  rightBtn.classList.add("arrow", "right");
  rightBtn.textContent = "❯";

  const slideContainer = document.createElement("div");
  slideContainer.classList.add("slide-container");

  const slidesData = [
    {
      img: img2,
      alt: "Mining Equipment",
      title: "Mining Equipment",
      text: "Durable solutions for all your mining needs."
    },
    {
      img: img1,
      alt: "Crushing Solutions",
      title: "Crushing Solutions",
      text: "Reliable technology for maximum efficiency."
    },
    {
      img: "logo.png",
      alt: "Consultancy",
      title: "Expert Consultancy",
      text: "Guidance for sustainable mining operations."
    }
  ];
  slidesData.forEach((data) => {
    const slide = document.createElement("div");
    slide.classList.add("slide");

    const img = document.createElement("img");
    img.src = data.img;
    img.alt = data.alt;

    const caption = document.createElement("div");
    caption.classList.add("caption");

    const h2 = document.createElement("h2");
    h2.textContent = data.title;

    const p = document.createElement("p");
    p.textContent = data.text;

    caption.appendChild(h2);
    caption.appendChild(p);
    slide.appendChild(img);
    slide.appendChild(caption);

    slideContainer.appendChild(slide);
  });

  heroSlider.appendChild(leftBtn);
  heroSlider.appendChild(slideContainer);
  heroSlider.appendChild(rightBtn);

  main.appendChild(heroSlider);
  
  const cards = [
    { class: "card-details", heading: "Shah Mining Solutions",
       text: " Excellence in Trading and Manufacturing Since 2004.Shah Mining Solutions is your trusted partner. With over two decades of dedicated service,we have established ourselves as a leading force in trading and manufacturing across Jharkhand, Bihar, West Bengal, and Chhattisgarh,specializing in stone crushing, coal, and the steel industry." },
    { class: "card-expertise", heading: "Our Expertise", text: "We specialize in manufacturing and trading top-quality material handling products tailored for the crusher, steel, and coal industries.Our state-of-the-art facilities are equipped with advanced technology, enabling us to produce durable, high-performance components that excel in demanding environments." },
    { class: "card-quality", heading: "Quality Assurance", text: "Our commitment to quality is reflected in our proven track record of excellence.We follow stringent quality control measures at every stage of operations, ensuring that our products and services consistently meet or exceed industry standards." },
    { class: "card-mission", heading: "Our Mission", text: "Our mission is to drive innovation and efficiency in the mining, steel, and coal sectors while upholding the highest standards of quality and integrity.We are dedicated to fostering long-term partnerships with our clients by delivering exceptional products and services that contribute to their success." },
    { class: "card-choice", heading: "Why choose us?", list: ["Proven Track Record: Over 20 years of industry experience and excellence.", "State-of-the-Art Manufacturing: Advanced technology and processes.", "Commitment to Quality: Rigorous quality checks and high standards.", "Customer-Centric Approach: Tailored solutions to meet specific needs."] }
  ];

  cards.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card", item.class);

    const h2 = document.createElement("h2");
    h2.textContent = item.heading;

    card.appendChild(h2);

    if (item.list) {
      const ul = document.createElement("ul");
      item.list.forEach(liText => {
        const li = document.createElement("li");
        li.textContent = liText;
        ul.appendChild(li);
      });
      card.appendChild(ul);
    } else {
      const p = document.createElement("p");
      p.textContent = item.text;
      card.appendChild(p);
    }

    main.appendChild(card);
  });
}
