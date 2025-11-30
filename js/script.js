// Globale variabler
let favorites = [];
let orderItems = {};
let tableNumber = null;
let totalPrice = 0;
let isInitialized = false;

// De 6 produktene
const coffeeMenu = [
  {
    id: 1,
    name: "C#Shot",
    type: "(Espresso)",
    price: 38,
    description:
      "en kraftig kompakt shot som gir alt deg energi til nå helt nye høyder",
    image: "images/cshot.png",
  },
  {
    id: 2,
    name: "CSSppuccino",
    type: "(Cappuccino)",
    price: 49,
    description:
      "Balansert og stilig, for deg som liker struktur og stil i hver slurk",
    image: "images/cspuc.png",
  },
  {
    id: 3,
    name: "LatteScript",
    type: "(Café Latte)",
    price: 52,
    description: "Smooth og kreativ, perfekt for lange kodesesjoner",
    image: "images/lattescript.png",
  },
  {
    id: 4,
    name: "Debug Drip",
    type: "(Filterkaffe)",
    price: 35,
    description: "Ren og enkel, for deg som liker å holde det oversiktlig",
    image: "images/dbug.png",
  },
  {
    id: 5,
    name: "Dark Mode Mocha",
    type: "(Mocha)",
    price: 55,
    description: "Søt og kraftfull kombinasjon av kaffe og sjokolade",
    image: "images/darkmode.png",
  },
  {
    id: 6,
    name: "Python Press",
    type: "(Cold Brew)",
    price: 42,
    description: "Kald og oppdaterende, perfekt for varme dager",
    image: "images/python.png",
  },
];

// Medlemmer/ansatte
const teamMembers = [
  {
    name: "Alice Koder",
    email: "alice@javabeans.no",
    role: "Lead Developer & Coffee Enthusiast",
  },
  {
    name: "Bob Brygg",
    email: "bob@javabeans.no",
    role: "Barista & UX Designer",
  },
  {
    name: "Charlie Debug",
    email: "charlie@javabeans.no",
    role: "Full Stack Developer & Coffee Tester",
  },
  {
    name: "Diana Script",
    email: "diana@javabeans.no",
    role: "Frontend Developer & Latte Artist",
  },
];

// DOM-innhold lastet
document.addEventListener("DOMContentLoaded", function () {
  // Forhindre flere initialiseringer
  if (isInitialized) return;
  isInitialized = true;

  // Mobilnavigasjon
  initializeMobileNav();

  // Sidespesifikk initialisering
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  switch (currentPage) {
    case "index.html":
    case "":
      initializeHomePage();
      break;
    case "menu.html":
      initializeMenuPage();
      break;
    case "order.html":
      initializeOrderPage();
      break;
    case "thankyou.html":
      initializeThankYouPage();
      break;
  }
});

// Mobile Navigation
function initializeMobileNav() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Lukk meny når du klikker på navigasjonslenker
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }
}

// HJEMMESIDE FUNKSJONALITET
function initializeHomePage() {
  initializeCarousel();
  initializeEasterEgg();
  initializeTypewriterEffect();
}

// Karusell-funksjonalitet
function initializeCarousel() {
  const images = document.querySelectorAll("#carousel img");
  if (images.length === 0) return; // Ingen bilder funnet

  let current = 0;

  function showImage(index) {
    images.forEach((img) => img.classList.remove("active"));
    if (images[index]) {
      images[index].classList.add("active");
    }
  }

  function nextImage() {
    current = (current + 1) % images.length;
    showImage(current);
  }

  // Start karusellen
  showImage(0);
  setInterval(nextImage, 3000);
}

// Påskeegg - Konami-kode + Klikk-kombinasjon
function initializeEasterEgg() {
  let konamiCode = [];
  const konamiSequence = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "KeyB",
    "KeyA",
  ];

  let clickCount = 0;
  let isKonamiActive = false;

  // Konami-kode lytter
  document.addEventListener("keydown", function (e) {
    konamiCode.push(e.code);

    if (konamiCode.length > konamiSequence.length) {
      konamiCode.shift();
    }

    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
      isKonamiActive = true;
      showEasterEggHint();
    }
  });

  // Klikk-lytter for kaffe-kopp bilde
  const heroImage = document.querySelector(".hero-image img");
  if (heroImage) {
    heroImage.addEventListener("click", function () {
      clickCount++;

      if (isKonamiActive && clickCount >= 3) {
        activateEasterEgg();
        clickCount = 0;
        isKonamiActive = false;
        konamiCode = [];
      } else if (clickCount >= 10) {
        showEasterEggHint();
        clickCount = 0;
      }
    });
  }
}

function showEasterEggHint() {
  const hint = document.createElement("div");
  hint.innerHTML = `
        <div style="position: fixed; top: 20px; right: 20px; background: var(--color-panel); 
                    padding: 1rem; border-radius: 10px; z-index: 1000; color: var(--color-primary);
                    border: 2px solid var(--color-primary); animation: fadeInOut 4s ease-in-out;">
            💡 Hint: Try the Konami code, then click the coffee cup 3 times!<br>
            <small>↑↑↓↓←→←→BA</small>
        </div>
    `;
  document.body.appendChild(hint);

  setTimeout(() => {
    if (hint.parentNode) {
      hint.parentNode.removeChild(hint);
    }
  }, 4000);

  // Legg til CSS-animasjon
  const style = document.createElement("style");
  style.textContent = `
        @keyframes fadeInOut {
            0%, 100% { opacity: 0; transform: translateX(100px); }
            10%, 90% { opacity: 1; transform: translateX(0); }
        }
    `;
  document.head.appendChild(style);
}

function activateEasterEgg() {
  // Lag Matrix-regn effekt
  createMatrixRain();

  // Endre all tekst til programmeringstema
  const heroTitle = document.querySelector(".hero-title");
  const heroDescription = document.querySelector(".hero-description");
  const heroTagline = document.querySelector(".hero-tagline");

  if (heroTitle) {
    heroTitle.innerHTML = `
            Entering Debug Mode...
            <span class="subtitle">// System.out.println("Coffee initialized!");</span>
        `;
  }

  if (heroDescription) {
    heroDescription.innerHTML = `
            while(caffeine.level < required) {<br>
            &nbsp;&nbsp;drink(new JavaBeans());<br>
            &nbsp;&nbsp;productivity++;<br>
            }
        `;
  }

  if (heroTagline) {
    heroTagline.innerHTML = `
            if(coffee == null) {<br>
            &nbsp;&nbsp;throw new NeedCaffeineException();<br>
            }<br>
            return "Perfect coding session!";
        `;
  }

  // Spill feiringslyd (hvis lyd er tilgjengelig)
  playEasterEggSound();

  // Vis spesiell melding etter en kort forsinkelse
  setTimeout(() => {
    alert(
      "🎉 Påskeegg aktivert! 🎉\n\nDu fant den hemmelige utviklermodusen!\nNyt din gratis virtuelle kaffe ☕\n\n// Prestasjon oppnådd: Ekte Java-mester"
    );
  }, 1000);

  // Tilbakestill etter 10 sekunder
  setTimeout(() => {
    location.reload();
  }, 10000);
}

function createMatrixRain() {
  const matrix = document.createElement("canvas");
  matrix.style.position = "fixed";
  matrix.style.top = "0";
  matrix.style.left = "0";
  matrix.style.width = "100%";
  matrix.style.height = "100%";
  matrix.style.zIndex = "999";
  matrix.style.pointerEvents = "none";
  matrix.width = window.innerWidth;
  matrix.height = window.innerHeight;

  document.body.appendChild(matrix);

  const ctx = matrix.getContext("2d");
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*(){}[]<>/\\";
  const columns = Math.floor(matrix.width / 20);
  const drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = "rgba(14, 14, 16, 0.05)";
    ctx.fillRect(0, 0, matrix.width, matrix.height);

    ctx.fillStyle = "#00FF99";
    ctx.font = "15px monospace";

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * 20, drops[i] * 20);

      if (drops[i] * 20 > matrix.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  const interval = setInterval(draw, 50);

  setTimeout(() => {
    clearInterval(interval);
    if (matrix.parentNode) {
      matrix.parentNode.removeChild(matrix);
    }
  }, 8000);
}

function playEasterEggSound() {
  // Lag lydkontekst for et enkelt pip
  try {
    const audioContext = new (window.AudioContext ||
      window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  } catch (e) {
    console.log("Audio not available");
  }
}

// Typewriter-effekt for undertittel
function initializeTypewriterEffect() {
  const subtitle = document.querySelector(".hero-title .subtitle");
  if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = "";

    let i = 0;
    function typeWriter() {
      if (i < text.length) {
        subtitle.textContent = text.substring(0, i + 1) + "|";
        i++;
        setTimeout(typeWriter, 100);
      } else {
        // Blink med markøren litt, og fjern den deretter
        let blinkCount = 0;
        const blinkInterval = setInterval(() => {
          if (blinkCount % 2 === 0) {
            subtitle.textContent = text;
          } else {
            subtitle.textContent = text + "|";
          }
          blinkCount++;
          if (blinkCount > 6) {
            clearInterval(blinkInterval);
            subtitle.textContent = text;
          }
        }, 500);
      }
    }

    setTimeout(typeWriter, 1000);
  }
}

// MENY SIDE FUNKSJONALITET
function initializeMenuPage() {
  // Last inn favoritter først, deretter generer meny
  loadFavorites();
  generateCoffeeMenu();
}

function generateCoffeeMenu() {
  const coffeeGrid = document.getElementById("coffee-grid");
  if (!coffeeGrid) return;

  if (coffeeGrid.children.length > 0) return;

  // Legg til lastetilstand
  coffeeGrid.classList.add("loading");
  coffeeGrid.innerHTML = "";

  coffeeMenu.forEach((coffee) => {
    const coffeeCard = document.createElement("div");
    coffeeCard.className = "coffee-card";
    coffeeCard.innerHTML = `
            <button class="favorite-btn" onclick="toggleFavorite(${coffee.id})" 
                    id="fav-${coffee.id}" aria-label="Toggle favorite for ${
      coffee.name
    }">
                ${favorites.includes(coffee.id) ? "❤️" : "🤍"}
            </button>
            <img src="${coffee.image}" alt="${coffee.name} - ${coffee.type}" 
                 onerror="this.src='images/test.png'">
            <h3 class="coffee-name">${coffee.name}</h3>
            <p class="coffee-type">${coffee.type}</p>
            <p class="coffee-price">${coffee.price}kr</p>
            <p class="coffee-description">${coffee.description}</p>
            <button class="order-btn" onclick="addToOrder(${
              coffee.id
            })">Smak Her!</button>
        `;
    coffeeGrid.appendChild(coffeeCard);
  });

  // Fjern lastetilstand etter generering
  setTimeout(() => {
    coffeeGrid.classList.remove("loading");
  }, 100);
}

function toggleFavorite(coffeeId) {
  const coffee = coffeeMenu.find((c) => c.id === coffeeId);
  const favBtn = document.getElementById(`fav-${coffeeId}`);

  if (favorites.includes(coffeeId)) {
    // Fjern fra favoritter
    favorites = favorites.filter((id) => id !== coffeeId);
    favBtn.textContent = "🤍";
    alert(`${coffee.name} fjernet fra favoritter 💔`);
  } else {
    // Legg til i favoritter
    favorites.push(coffeeId);
    favBtn.textContent = "❤️";
    alert(`${coffee.name} lagt til i favoritter! ❤️`);
  }

  saveFavorites();
}

function saveFavorites() {
  localStorage.setItem("javaBeansFavorites", JSON.stringify(favorites));
}

function loadFavorites() {
  const saved = localStorage.getItem("javaBeansFavorites");
  if (saved) {
    favorites = JSON.parse(saved);
  }
}

function addToOrder(coffeeId) {
  const coffee = coffeeMenu.find((c) => c.id === coffeeId);

  if (!orderItems[coffeeId]) {
    orderItems[coffeeId] = {
      ...coffee,
      quantity: 0,
    };
  }

  orderItems[coffeeId].quantity += 1;
  saveOrder();

  alert(`${coffee.name} lagt til i bestilling! 🛒`);
}

function saveOrder() {
  localStorage.setItem("javaBeansOrder", JSON.stringify(orderItems));
}

function loadOrder() {
  const saved = localStorage.getItem("javaBeansOrder");
  if (saved) {
    orderItems = JSON.parse(saved);
  }
}
// BESTILLINGSIDE FUNKSJONALITET
function initializeOrderPage() {
  loadOrder();
  generateOrderForm();
  setupOrderControls();
  updateTotalPrice();
}

function generateOrderForm() {
  const coffeeOptions = document.getElementById("coffeeOptions");
  if (!coffeeOptions) return;

  coffeeOptions.innerHTML = "";

  coffeeMenu.forEach((coffee) => {
    const quantity = orderItems[coffee.id]?.quantity || 0;

    const optionDiv = document.createElement("div");
    optionDiv.className = "coffee-option";
    optionDiv.innerHTML = `
            <div class="coffee-info">
                <h4>${coffee.name}</h4>
                <p>${coffee.type} - ${coffee.price}kr</p>
            </div>
            <div class="quantity-controls">
                <button type="button" class="quantity-btn" onclick="decreaseQuantity(${coffee.id})">-</button>
                <span class="quantity" id="qty-${coffee.id}">${quantity}</span>
                <button type="button" class="quantity-btn" onclick="increaseQuantity(${coffee.id})">+</button>
            </div>
        `;
    coffeeOptions.appendChild(optionDiv);
  });
}

function increaseQuantity(coffeeId) {
  const coffee = coffeeMenu.find((c) => c.id === coffeeId);

  if (!orderItems[coffeeId]) {
    orderItems[coffeeId] = {
      ...coffee,
      quantity: 0,
    };
  }

  orderItems[coffeeId].quantity += 1;
  document.getElementById(`qty-${coffeeId}`).textContent =
    orderItems[coffeeId].quantity;
  updateTotalPrice();
  saveOrder();
}

function decreaseQuantity(coffeeId) {
  if (orderItems[coffeeId] && orderItems[coffeeId].quantity > 0) {
    orderItems[coffeeId].quantity -= 1;

    if (orderItems[coffeeId].quantity === 0) {
      delete orderItems[coffeeId];
    }

    document.getElementById(`qty-${coffeeId}`).textContent =
      orderItems[coffeeId]?.quantity || 0;
    updateTotalPrice();
    saveOrder();
  }
}

function updateTotalPrice() {
  totalPrice = 0;

  Object.values(orderItems).forEach((item) => {
    totalPrice += item.price * item.quantity;
  });

  const totalElement = document.getElementById("totalPrice");
  if (totalElement) {
    totalElement.textContent = totalPrice;
  }
}

function setupOrderControls() {
  // Bordnummer knapp
  const tableBtn = document.getElementById("tableNumberBtn");
  if (tableBtn) {
    tableBtn.addEventListener("click", function () {
      const number = prompt("Skriv inn bordnummer:");
      if (number && number.trim()) {
        tableNumber = number.trim();
        document.getElementById("tableNumber").textContent = tableNumber;
        document.getElementById("tableNumberDisplay").style.display = "block";
      }
    });
  }

  // Tøm bestilling knapp
  const clearBtn = document.getElementById("clearOrderBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      if (confirm("Er du sikker på at du vil tømme bestillingen?")) {
        orderItems = {};
        tableNumber = null;
        localStorage.removeItem("javaBeansOrder");
        generateOrderForm();
        updateTotalPrice();
        document.getElementById("tableNumberDisplay").style.display = "none";
        alert("Bestilling tømt! 🗑️");
      }
    });
  }

  // Bestillingsskjema innsending
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (Object.keys(orderItems).length === 0) {
        alert("Vennligst velg minst én kaffe før du fullfører bestillingen.");
        return;
      }

      // Lagre bestillingsdetaljer for takk-siden
      const orderDetails = {
        items: orderItems,
        total: totalPrice,
        tableNumber: tableNumber,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
        timestamp: new Date().toISOString(),
      };

      localStorage.setItem("lastOrder", JSON.stringify(orderDetails));

      // Omdiriger til takk-siden
      window.location.href = "thankyou.html";
    });
  }
}

// TAKKESIDE FUNKSJONALITET
function initializeThankYouPage() {
  generateTeamMembers();
  setupContactModal();
}

function generateTeamMembers() {
  const teamGrid = document.getElementById("teamGrid");
  if (!teamGrid) return;

  teamGrid.innerHTML = "";

  // Bruk for-løkke som krevd
  for (let i = 0; i < teamMembers.length; i++) {
    const member = teamMembers[i];
    const memberDiv = document.createElement("div");
    memberDiv.className = "team-member";
    memberDiv.innerHTML = `
            <h3>${member.name}</h3>
            <p>${member.email}</p>
            <p>${member.role}</p>
            <button class="contact-btn" onclick="openContactModal('${member.name}', '${member.email}')">
                Kontakt meg
            </button>
        `;
    teamGrid.appendChild(memberDiv);
  }
}

function openContactModal(name, email) {
  const modal = document.getElementById("contactModal");
  const memberNameSpan = document.getElementById("memberName");

  if (modal && memberNameSpan) {
    memberNameSpan.textContent = name;
    modal.style.display = "block";

    // Lagre e-post for skjema innsending
    modal.dataset.memberEmail = email;
  }
}

function setupContactModal() {
  const modal = document.getElementById("contactModal");
  const closeBtn = document.querySelector(".close");
  const contactForm = document.getElementById("contactForm");

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const message = document.getElementById("contactMessage").value;
      if (message.trim()) {
        alert("Din melding er sendt! 📧");
        modal.style.display = "none";
        contactForm.reset();
      }
    });
  }
}

// Verktøyfunksjoner for tilgjengelighet
document.addEventListener("keydown", function (e) {
  // Escape-tasten lukker modaler
  if (e.key === "Escape") {
    const modal = document.getElementById("contactModal");
    if (modal && modal.style.display === "block") {
      modal.style.display = "none";
    }
  }
});

// Legg til jevn rulling for interne lenker
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// Legg til lastetilstandshåndtering
window.addEventListener("load", function () {
  document.body.classList.add("loaded");
});

// Konsoll påskeegg melding
console.log(
  `
%c
     ╔═══════════════════════════════╗
     ║         Java Beans            ║
     ║    // der kode møter kaffe    ║
     ╚═══════════════════════════════╝

     🔍 Leter du etter påskeegg? 
     Prøv Konami-koden: ↑↑↓↓←→←→BA
     Klikk deretter på kaffekoppen 3 ganger!
     
     ☕ God koding!
`,
  "color: #00FF99; font-family: monospace; font-size: 12px;"
);

// Add function for brand logo
document.addEventListener("DOMContentLoaded", onPageLoad);
  function onPageLoad(){
    const brandLinks = document.querySelectorAll(".brand-link");

      for(let i = 0; i < brandLinks.length; i++){
        const el = brandLinks[i];
        el.addEventListener("click", goToHomePage);
      }
  }
  function goToHomePage(){
    window.location.href = "index.html";
  }