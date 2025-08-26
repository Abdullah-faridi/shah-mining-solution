import gearBoxImg from "./images/gear-box.jpeg"
import concaveImg from "./images/concave.jpeg"
import dthImg from "./images/dth.png"
import jawplateImg from "./images/jaw-plate.jpg"
import motorImg from "./images/motor.jpeg"
import boltImg from "./images/hightensilebolt.png"
import rockbreakerImg from "./images/rockbreaker.png"
import conveyerbeltImg from "./images/conveyer-belts.png"
import bearingImg from "./images/bearings.jpg"
import vbeltImg from "./images/v-belt.png"
import wireImg from "./images/wire-mesh.png"
import screenImg from "./images/screen.png"
import pulleyImg from "./images/pulley.png"


export default function loadAllProducts() {
    const main = document.querySelector("main");
    main.innerHTML = ""; 
  
    
    const heading = document.createElement("h2");
    heading.textContent = "Available Products";
    heading.classList.add("products-heading");
    main.appendChild(heading);
  
   
    const container = document.createElement("div");
    container.classList.add("products-container");
  
    const products = [
      {
        name: "Jaw plate",
        details: "Durable manganese steel plates used in jaw crushers to break down large rocks into smaller pieces.",
        img: jawplateImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Concave",
        details: "Heavy-duty wear part in cone crushers, working with the mantle to crush material efficiently.",
        img: concaveImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Screen",
        details: "A complete screening unit (often a vibrating screen) used to separate material into different sizes.",
        img: screenImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Wire Mesh",
        details: "The replaceable woven mesh surface fitted onto the screen that actually does the filtering/sieving.",
        img: wireImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Conveyer Belts",
        details: "Durable conveyor belts designed for efficient handling of bulk materials, ensuring smooth and reliable transport in mining and crushing operations.",
        img: conveyerbeltImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "V Belts",
        details: "High-strength V-belts for power transmission, delivering reliable performance in crushers, conveyors, and other heavy-duty machinery.",
        img: vbeltImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Bearings",
        details: "Durable industrial bearings engineered to reduce friction and ensure smooth operation of mining and crushing equipment.",
        img: bearingImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Gear Box",
        details: "Robust gearboxes designed for heavy-duty applications, ensuring efficient torque transmission.",
        img: gearBoxImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "DTH",
        details:"Reliable drilling tools built for high penetration and long-lasting performance.",
        img: dthImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name:"Pulley",
        details:"Durable pulleys for conveyor and crusher systems, ensuring smooth material handling.",
        img: pulleyImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name:"Electric Motors",
        details:"High-performance electric motors engineered for mining and crushing operations.",
        img: motorImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "High Tensile Bolts",
        details:"Precision-engineered high tensile bolts for secure and long-lasting fastening.",
        img: boltImg,
        specs: { length: "—", breadth: "—" }
      },
      {
        name: "Rock Breaker Tools",
        details:"Heavy-duty rock breaker tools built for maximum impact and durability.",
        img: rockbreakerImg,
        specs: { length: "—", breadth: "—" }
      }
      

    ];
  
    
    products.forEach(p => {
      const card = document.createElement("div");
      card.classList.add("product-card");
  
      const img = document.createElement("img");
      img.classList.add("product-image");
      img.src = p.img;
      img.alt = p.name;
  
      const name = document.createElement("h3");
      name.textContent = p.name;
  
      const details = document.createElement("p");
      details.textContent = p.details;
  
      const specs = document.createElement("div");
      specs.classList.add("product-specs");
      specs.innerHTML = `
        <p><strong>Length:</strong> ${p.specs.length}</p>
        <p><strong>Breadth:</strong> ${p.specs.breadth}</p>
      `;
  
      card.appendChild(img);
      card.appendChild(name);
      card.appendChild(details);
      card.appendChild(specs);
  
      container.appendChild(card);
    });
  
    main.appendChild(container);
  }
  