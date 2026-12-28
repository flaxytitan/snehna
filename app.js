document.addEventListener("DOMContentLoaded", () => {
  // 1. Header & Hero Info
  document.getElementById("hero-tagline").textContent = SITE_CONFIG.tagline;
  document.getElementById("month-pill").textContent = SITE_CONFIG.monthLabel;
  document.getElementById("trends-subtitle").textContent = SITE_CONFIG.trendsSubtitle;
  document.getElementById("year").textContent = new Date().getFullYear();

// Lightbox elements & controls
  const lightbox = document.getElementById("princess-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxName = document.getElementById("lightbox-name");
  const lightboxDress = document.getElementById("lightbox-dress");
  const lightboxInsta = document.getElementById("lightbox-insta");

  const openLightbox = (person, imgSrc) => {
    const cleanHandle = person.instaId.replace(/^@/, "");
    lightboxImg.src = imgSrc;
    lightboxImg.alt = person.name;
    lightboxName.textContent = person.name;
    lightboxDress.textContent = person.dressName || "";
    lightboxInsta.textContent = person.instaId;
    lightboxInsta.href = `https://instagram.com/${cleanHandle}`;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("active")) {
      closeLightbox();
    }
  });

  // Helper: Fallback if an image is missing
  const fallbackImg = (label) =>
    `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='800'>
        <rect width='100%' height='100%' fill='#f5efe2'/>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
          fill='#5c3a67' font-family='Georgia, serif' font-size='26'>${label}</text>
      </svg>`
    )}`;

  // 2. Render Trends for This Month (from designs_available/)
  const trendsContainer = document.getElementById("trends-container");
  SITE_CONFIG.trends.forEach((item) => {
    const card = document.createElement("article");
    card.className = "trend-card";
    card.innerHTML = `
      <div class="trend-img-wrap">
        ${item.tag ? `<span class="trend-tag">${item.tag}</span>` : ""}
        <img
          src="designs_available/${item.image}"
          alt="${item.title}"
          onerror="this.src='${fallbackImg(item.title)}'"
        />
      </div>
      <div class="trend-body">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        ${item.price ? `<span class="trend-price">${item.price}</span>` : ""}
      </div>
    `;
    trendsContainer.appendChild(card);
  });

 // 3. Render Snehna Princess (from snehna_princess/)
  const princessContainer = document.getElementById("princess-container");
  SITE_CONFIG.princesses.forEach((person, index) => {
    const card = document.createElement("article");
    card.className = "princess-card";

    if (!person.announced) {
      card.innerHTML = `
        <div class="princess-img-wrap">
          <span class="tba-sticker">To Be Announced</span>
          <div class="tba-placeholder">
            <div class="tba-crown">&#9819;</div>
            <p>Princess #${index + 1}</p>
          </div>
        </div>
        <div class="princess-info">
          <h3>Coming Soon</h3>
          <p class="princess-dress">Tag us to get featured!</p>
          <span class="insta-link">To Be Decided</span>
        </div>
      `;
    } else {
      const cleanHandle = person.instaId.replace(/^@/, "");
      const imgPath = `snehna_princess/${person.image}`;
      card.innerHTML = `
        <div class="princess-img-wrap clickable" title="Click to view full poster">
          <img
            src="${imgPath}"
            alt="${person.name}"
            onerror="this.src='${fallbackImg(person.name)}'"
          />
        </div>
        <div class="princess-info">
          <h3>${person.name}</h3>
          <p class="princess-dress">${person.dressName || ""}</p>
          <a
            class="insta-link"
            href="https://instagram.com/${cleanHandle}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${person.instaId}
          </a>
        </div>
      `;

      // Open bigger poster when clicking the image
      const imgWrap = card.querySelector(".princess-img-wrap");
      const imgEl = imgWrap.querySelector("img");
      imgWrap.addEventListener("click", () => {
        openLightbox(person, imgEl.src);
      });
    }
    princessContainer.appendChild(card);
  });

  // 4. Render Poetry & Design Inspiration (from inspiration/)
  const inspirationContainer = document.getElementById("inspiration-container");
  SITE_CONFIG.inspirations.forEach((cardData) => {
    const card = document.createElement("article");
    card.className = "inspiration-card";
    card.innerHTML = `
      <div class="inspiration-media">
        <img
          src="inspiration/${cardData.image}"
          alt="${cardData.title}"
          onerror="this.src='${fallbackImg(cardData.title)}'"
        />
      </div>
      <div class="inspiration-content">
        <span class="inspiration-type">${cardData.type}</span>
        <h3>${cardData.title}</h3>
        <p class="inspiration-creator">${cardData.creator}</p>
        <p class="poem-text">${cardData.poem}</p>
        ${
          cardData.inspiredDress
            ? `<p class="inspired-dress-note">${cardData.inspiredDress}</p>`
            : ""
        }
      </div>
    `;
    inspirationContainer.appendChild(card);
  });

  // 5. Render Contact Us
  const c = SITE_CONFIG.contact;
  document.getElementById("contact-container").innerHTML = `
    <div class="contact-item">
      <h3>WhatsApp</h3>
      <a href="${c.whatsappLink}" target="_blank" rel="noopener noreferrer">${c.whatsappNumber}</a>
    </div>
    <div class="contact-item">
      <h3>Instagram</h3>
      <a href="${c.instagramLink}" target="_blank" rel="noopener noreferrer">${c.instagramHandle}</a>
    </div>
    <div class="contact-item">
      <h3>Email</h3>
      <a href="mailto:${c.email}">${c.email}</a>
    </div>
    <div class="contact-item">
      <h3>Studio</h3>
      <p>${c.location}</p>
    </div>
  `;

// 6. Render Founder's Thought & Round Image
  document.getElementById("founder-quote").textContent = `"${SITE_CONFIG.founder.thought}"`;
  document.getElementById("founder-sign").textContent = SITE_CONFIG.founder.name;

  const founderImg = document.getElementById("founder-img");
  founderImg.src = SITE_CONFIG.founder.image;
  founderImg.onerror = () => {
    founderImg.src = fallbackImg("Founder");
  };
});