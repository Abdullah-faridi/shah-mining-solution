export function loadAbout(main) {
    main.innerHTML = "";
  
    const section = document.createElement("section");
    section.classList.add("about-card");
  
    section.innerHTML = `
      <h2>About Us</h2>
      <div class="about-content">
        <p>
          We provide high-quality machinery parts and solutions for mining, crushing, and industrial applications.
          Our mission is to deliver reliable products and excellent service to our customers worldwide.
        </p>
  
        <div class="contact-card">
          <h3>Contact Information</h3>
          <div class="contact-info">
            <p><strong>Corporate Off.:</strong>D-902, Urbtech Trade Center, Sector 132, Noida, UP</p>
            <p><strong>Office:</strong> Harmu Road, Garhikhana, Ranchi, Jharkhand</p>
            <p><strong>Call:</strong> <a href="tel:+919871221985">+91 9871221985</a></p>
            <p><strong>Workshop/Godown:</strong> Barhu, Kanke Pithoriya Road,Ranchi</p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/+919334714144" target="_blank">+91 9334714144</a></p>
            <p><strong>Email:</strong> <a href="mailto:shahmining25@gmail.com">shahmining25@gmail.com</a></p>
          </div>
        </div>
      </div>
    `;
  
    main.appendChild(section);
  }
  