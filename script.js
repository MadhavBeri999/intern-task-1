


// --- 1. Page Content (JSON-like object) ---
const pageContent = {
    navLinks: [
        { title: "Home", href: "#" },
        { title: "Services", href: "#what-we-do" },
        { title: "Portfolio", href: "#featured-work" },
        { title: "Why Us", href: "#why-choose-us" }, // Added new section link
        { title: "Career", href: "#join-us-section" },
        { title: "Blog", href: "#" },
        { title: "Contact", href: "#contact" }
    ],
    hero: {
        title: "Transform Your Ideas<br>Into <span class='text-brand-light-1'>Digital Reality</span>",
        subtitle: "Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, we bring innovation and excellence to every project with our expert team of developers."
    }
};

// --- 2. DOM Elements ---
const header = document.getElementById("main-header");
const navLinksContainer = document.getElementById("nav-links-container");
const mobileLinksContainer = document.getElementById("mobile-links-container");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const heroTitle = document.getElementById("hero-title");
const heroSubtitle = document.getElementById("hero-subtitle");

// --- 3. Populate Content ---
function populateContent() {
    // Populate Hero
    heroTitle.innerHTML = pageContent.hero.title;
    heroSubtitle.textContent = pageContent.hero.subtitle;

    // Populate Nav Links
    let navHTML = '';
    let mobileNavHTML = '';

    pageContent.navLinks.forEach(link => {
        navHTML += `
                    <a href="${link.href}" class="nav-link text-white font-medium hover:text-brand-light-1 transition-colors">${link.title}</a>
                `;
        mobileNavHTML += `
                    <a href="${link.href}" class="block p-3 hover:bg-gray-100 rounded-md font-medium">${link.title}</a>
                `;
    });

    navLinksContainer.innerHTML = navHTML;
    mobileLinksContainer.innerHTML = mobileNavHTML;
}

// --- 4. Navbar Scroll Effect ---
function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add("navbar-scrolled");
        header.classList.remove("navbar-transparent");
    } else {
        header.classList.remove("navbar-scrolled");
        header.classList.add("navbar-transparent");
    }
}

// --- 5. Mobile Menu Toggle ---
function toggleMobileMenu() {
    mobileMenu.classList.toggle("hidden");
}



// --- 7. Counting Animation Function ---
function animateCounter(element, start, end, duration) {
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);

        // Calculate value and update
        const currentValue = Math.floor(progress * (end - start) + start);
        element.innerHTML = currentValue;

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        } else {
            element.innerHTML = end; // Ensure it ends on the exact number
        }
    }

    requestAnimationFrame(animation);
}

// --- 8. 3D Carousel Logic ---
const carouselContainer = document.getElementById('carousel-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const cards = document.querySelectorAll('.carousel-card');
const numCards = cards.length;
// 90 degrees separation for 4 cards (360 / 4)
const angle = 360 / numCards;

let currentRotation = 0;
let currentIndex = 0;

// Function to update the carousel position and highlight the active card
function updateCarousel(direction) {

    // Calculate new rotation and index
    if (direction === 'next') {
        currentRotation -= angle;
        currentIndex = (currentIndex + 1) % numCards;
    } else if (direction === 'prev') {
        currentRotation += angle;
        currentIndex = (currentIndex - 1 + numCards) % numCards;
    }

    // Apply the new rotation to the entire container (this spins the projects)
    carouselContainer.style.transform = `translate(-50%, -50%) rotateY(${currentRotation}deg)`;

    // Apply the spotlight effect and z-index to individual cards
    cards.forEach((card, index) => {
        const isActive = index === currentIndex;
        const scale = isActive ? 'scale(1.1)' : 'scale(1)';

        // Card rotation in 3D space is based on its initial position (index * angle)
        // The container rotation (currentRotation) makes it move.
        // We re-apply the fixed positioning plus the dynamic scale for the spotlight.
        card.style.transform = `rotateY(${index * angle}deg) translateZ(var(--carousel-radius)) ${scale}`;
        card.style.opacity = isActive ? '1' : '0.7';

        // Simple z-index management: active card is highest, cards facing the rear are lowest.
        // A card is facing forward if its total rotation angle is near 0 or 360/0.
        const totalRotation = (index * angle + currentRotation) % 360;

        // Adjust for negative rotation values
        const normalizedRotation = totalRotation < 0 ? totalRotation + 360 : totalRotation;

        // Set high z-index for cards roughly facing the viewer (0 to 90 and 270 to 360)
        card.style.zIndex = (normalizedRotation > 270 || normalizedRotation < 90) ? '10' : '1';
    });
}

function initializeCarousel() {
    // Set the initial scale and z-index for the very first card
    cards.forEach((card, index) => {
        const scale = (index === 0) ? 'scale(1.1)' : 'scale(1)';
        card.style.opacity = (index === 0) ? '1' : '0.7';
        card.style.transform = `rotateY(${index * angle}deg) translateZ(var(--carousel-radius)) ${scale}`;
        card.style.zIndex = (index === 0) ? '10' : '1';
    });
}

// Event Listeners for buttons
nextBtn.addEventListener('click', () => updateCarousel('next'));
prevBtn.addEventListener('click', () => updateCarousel('prev'));


// --- 9. Event Listeners ---
document.addEventListener("DOMContentLoaded", () => {
    populateContent();

    // Load Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Navbar scroll
    window.addEventListener("scroll", handleScroll);

    // Mobile menu
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);



    // Initialize the carousel spotlight effect
    initializeCarousel();

    // --- Intersection Observer for Counters ---
    const statsSection = document.getElementById('stats-section');
    const countWeb = document.getElementById('count-web');
    const countMobile = document.getElementById('count-mobile');
    const countCrm = document.getElementById('count-crm');

    let hasAnimated = false; // Flag to ensure animation only runs once

    // Create the observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // When the element is 50% in view and hasn't animated yet
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true; // Set flag

                // Start animations
                animateCounter(countWeb, 0, 10, 1500);
                animateCounter(countMobile, 0, 4, 1500);
                animateCounter(countCrm, 0, 1, 1000);

                // Stop observing
                observer.unobserve(statsSection);
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the section is visible

    // Start observing the stats section
    if (statsSection) {
        observer.observe(statsSection);
    }
    // --- END: Intersection Observer ---

});

// === Tech data ===
const technologies = [
  "React and next js",
  "Node js and type script",
  "AWS, azure and gcp",
  "Python ml, analytics",
  "Flutter",
  "Terraform and kubernetes",
  "Postgres",
  "Mongo and redis",
  "Figma",
  "Lottie and story book"
];

const techLogos = {
  "React and next js": "react.webp",
  "Node js and type script": "nodejs.jpg",
  "AWS, azure and gcp": "aws.webp",
  "Python ml, analytics": "python.jpg",
  "Flutter": "flutter-logo.png",
  "Terraform and kubernetes": "kubernetes.webp",
  "Postgres": "postgresql.jpg",
  "Mongo and redis": "mongodb.png",
  "Figma": "Figma.png",
  "Lottie and story book": "lotie.webp"
};

// === DOM references ===
const techList = document.getElementById('tech-list');
let resizeTimer = null;

// Create a single card element
function createTechCard(name) {
  const imgSrc = techLogos[name] || "placeholder.png";
  const card = document.createElement('div');
  card.className = 'tech-card';
  card.innerHTML = `
    <img src="${imgSrc}" alt="${name} Logo"
         onerror="this.onerror=null;this.src='https://placehold.co/64x64/f3f4f6/374151?text=Logo'"/>
    <p class="text-sm font-semibold" style="color:#111826; margin:0; text-align:center;">${name}</p>
  `;
  return card;
}

// Populate and duplicate content exactly once
function populateTechScroll() {
  // clear previous content (safe to call multiple times)
  techList.innerHTML = '';

  // create a DocumentFragment for performance
  const frag = document.createDocumentFragment();

  // first copy
  technologies.forEach(name => frag.appendChild(createTechCard(name)));

  // second copy (duplicate)
  technologies.forEach(name => frag.appendChild(createTechCard(name)));

  techList.appendChild(frag);
}

// Calculate scroll distance and speed to make perceived speed stable across devices
function adjustScrollAnimation() {
  // ensure there's content
  if (!techList || techList.children.length === 0) return;

  // total width of scroll-content (includes both copies)
  const totalWidth = techList.scrollWidth;
  // half width corresponds to one full sequence (we duplicated)
  const oneSequenceWidth = totalWidth / 2;

  // Set the CSS variable for transform distance (negative px)
  techList.style.setProperty('--scroll-distance', `-${oneSequenceWidth}px`);

  // Choose a sensible speed in pixels per second (tunable)
  // Higher pxPerSec -> faster perceived speed
  const pxPerSecond = 140; // you can tune this (120-220 range)
  let durationSeconds = Math.max(6, Math.round(oneSequenceWidth / pxPerSecond)); // clamp min 6s

  // For very long sequences, clamp upper bound so it doesn't become too slow
  if (durationSeconds > 25) durationSeconds = 25;

  // Set computed duration as CSS variable
  techList.style.setProperty('--scroll-speed', `${durationSeconds}s`);
}

// Debounced resize handler
function onResizeDebounced() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    adjustScrollAnimation();
  }, 150);
}

// Pause/resume helpers for mobile touch
function addTouchPauseSupport() {
  // pause on touchstart, resume on touchend/cancel
  techList.addEventListener('touchstart', () => {
    techList.style.animationPlayState = 'paused';
  }, {passive: true});

  techList.addEventListener('touchend', () => {
    techList.style.animationPlayState = 'running';
  }, {passive: true});

  techList.addEventListener('touchcancel', () => {
    techList.style.animationPlayState = 'running';
  }, {passive: true});
}

// Initialize on DOM ready
function initTechScroller() {
  populateTechScroll();
  // slight delay to ensure images (if any) contribute to scrollWidth
  // If you have many remote images, you can wait for load; this is a general safe delay
  setTimeout(() => {
    adjustScrollAnimation();
  }, 80);

  window.addEventListener('resize', onResizeDebounced);
  addTouchPauseSupport();
}

// run
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTechScroller);
} else {
  initTechScroller();
}


// Show chatbot automatically after 10 sec of scroll
let scrollTimer = null;

window.addEventListener("scroll", () => {
    if (!scrollTimer) {
        scrollTimer = setTimeout(() => {
            document.getElementById("chatbot-window").style.display = "block";
        }, 30000);
    }
});

// Manual open
document.getElementById("chatbot-button").addEventListener("click", () => {
    document.getElementById("chatbot-window").style.display = "block";
});

// Manual close
document.getElementById("chatbot-close").addEventListener("click", () => {
    document.getElementById("chatbot-window").style.display = "none";
});

// Form submit
document.getElementById("cb-submit").addEventListener("click", () => {
    let name = document.getElementById("cb-name").value.trim();
    let email = document.getElementById("cb-email").value.trim();
    let msg = document.getElementById("cb-msg").value.trim();

    // CLIENT-SIDE VALIDATION
    if (name === "") {
        alert("Please enter your name");
        return;
    }
    if (email === "" || !email.includes("@")) {
        alert("Invalid email address");
        return;
    }
    if (msg === "") {
        alert("Please enter a message");
        return;
    }

    // JSON PAYLOAD FOR FUTURE API
    let payload = {
        name: name,
        email: email,
        message: msg,
        timestamp: new Date().toISOString()
    };

    console.log("Prepared JSON payload:", payload);

    // Show success message
    document.getElementById("cb-success").style.display = "block";

    // Reset fields
    document.getElementById("cb-name").value = "";
    document.getElementById("cb-email").value = "";
    document.getElementById("cb-msg").value = "";
});


// Reveal elements on scroll
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Uncomment below if you want animations to run only once
            // revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2   // section visible 20% triggers animation
});

// observe every reveal element
revealElements.forEach(el => revealObserver.observe(el));
