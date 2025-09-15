// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Form submission
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    this.reset();
  });

// Add scroll effect to navbar
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(15, 15, 35, 0.95)";
  } else {
    navbar.style.background = "rgba(15, 15, 35, 0.9)";
  }
});

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all sections and cards
document
  .querySelectorAll(".section, .skill-card, .project-card, .service-card")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";
  function typing() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

// Initialize typing effect when page loads
window.addEventListener("load", function () {
  const heroTitle = document.querySelector(".hero-content h1");
  const originalText = heroTitle.textContent;
  typeWriter(heroTitle, originalText, 80);
});

// Add floating animation to profile images
function addFloatingAnimation() {
  const profileCircles = document.querySelectorAll(".profile-circle");
  profileCircles.forEach((circle) => {
    circle.style.animation = "float 6s ease-in-out infinite";
  });
}

// Add floating keyframes
const floatingKeyframes = `
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
    }
`;

const styleSheet = document.createElement("style");
styleSheet.textContent = floatingKeyframes;
document.head.appendChild(styleSheet);

// Apply floating animation
addFloatingAnimation();

// Add particle effect
function createParticle() {
  const particle = document.createElement("div");
  particle.style.position = "fixed";
  particle.style.width = "4px";
  particle.style.height = "4px";
  particle.style.background = "linear-gradient(45deg, #00d4ff, #7b68ff)";
  particle.style.borderRadius = "50%";
  particle.style.pointerEvents = "none";
  particle.style.zIndex = "999";
  particle.style.left = Math.random() * window.innerWidth + "px";
  particle.style.top = window.innerHeight + "px";
  particle.style.opacity = "0.7";

  document.body.appendChild(particle);

  const animation = particle.animate(
    [
      { transform: "translateY(0px)", opacity: 0.7 },
      {
        transform: "translateY(-" + (window.innerHeight + 100) + "px)",
        opacity: 0,
      },
    ],
    {
      duration: Math.random() * 3000 + 2000,
      easing: "linear",
    }
  );

  animation.onfinish = () => particle.remove();
}

// Create particles periodically
setInterval(createParticle, 300);

// Add glow effect on hover for buttons
document
  .querySelectorAll(".btn-primary, .btn-secondary, .hire-btn")
  .forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.boxShadow = "0 0 20px rgba(0, 212, 255, 0.5)";
    });

    button.addEventListener("mouseleave", function () {
      this.style.boxShadow = "none";
    });
  });

// Add counter animation for stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = Math.floor(start) + "+";
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target + "+";
    }
  }
  updateCounter();
}

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const statNumber = entry.target.querySelector("h3");
      const targetValue = parseInt(statNumber.textContent);
      animateCounter(statNumber, targetValue);
      statsObserver.unobserve(entry.target);
    }
  });
});

document.querySelectorAll(".stat").forEach((stat) => {
  statsObserver.observe(stat);
});

// Add mobile menu toggle
function createMobileMenu() {
  const navbar = document.querySelector(".nav-container");
  const menuBtn = document.createElement("div");
  menuBtn.className = "mobile-menu-btn";
  menuBtn.innerHTML = "☰";
  menuBtn.style.display = "none";
  menuBtn.style.fontSize = "24px";
  menuBtn.style.cursor = "pointer";
  menuBtn.style.color = "#00d4ff";

  const navMenu = document.querySelector(".nav-menu");

  menuBtn.addEventListener("click", function () {
    navMenu.style.display = navMenu.style.display === "flex" ? "none" : "flex";
  });

  navbar.appendChild(menuBtn);

  // Show/hide mobile menu button based on screen size
  function checkScreenSize() {
    if (window.innerWidth <= 768) {
      menuBtn.style.display = "block";
      navMenu.style.display = "none";
      navMenu.style.position = "absolute";
      navMenu.style.top = "100%";
      navMenu.style.left = "0";
      navMenu.style.right = "0";
      navMenu.style.background = "rgba(15, 15, 35, 0.95)";
      navMenu.style.flexDirection = "column";
      navMenu.style.padding = "20px";
    } else {
      menuBtn.style.display = "none";
      navMenu.style.display = "flex";
      navMenu.style.position = "static";
      navMenu.style.background = "none";
      navMenu.style.flexDirection = "row";
      navMenu.style.padding = "0";
    }
  }

  window.addEventListener("resize", checkScreenSize);
  checkScreenSize();
}

createMobileMenu();

// Add progress bar for page scroll
function createProgressBar() {
  const progressBar = document.createElement("div");
  progressBar.style.position = "fixed";
  progressBar.style.top = "0";
  progressBar.style.left = "0";
  progressBar.style.width = "0%";
  progressBar.style.height = "3px";
  progressBar.style.background = "linear-gradient(45deg, #00d4ff, #7b68ff)";
  progressBar.style.zIndex = "9999";
  progressBar.style.transition = "width 0.1s ease";

  document.body.appendChild(progressBar);

  window.addEventListener("scroll", function () {
    const scrolled =
      (window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight)) *
      100;
    progressBar.style.width = scrolled + "%";
  });
}

createProgressBar();

console.log("Portfolio website loaded successfully! ✨");

// Add skill progress bars animation
function createSkillBars() {
  const skills = [
    { name: "HTML/CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "React", level: 85 },
    { name: "Node.js", level: 80 },
    { name: "PHP", level: 75 },
    { name: "Python", level: 70 },
  ];

  const skillsSection = document.querySelector("#skills .container");
  const skillBarsContainer = document.createElement("div");
  skillBarsContainer.className = "skill-bars";
  skillBarsContainer.style.marginTop = "50px";

  skills.forEach((skill) => {
    const skillBar = document.createElement("div");
    skillBar.className = "skill-bar";
    skillBar.innerHTML = `
            <div class="skill-info">
                <span>${skill.name}</span>
                <span>${skill.level}%</span>
            </div>
            <div class="skill-progress">
                <div class="skill-progress-bar" data-level="${skill.level}"></div>
            </div>
        `;
    skillBarsContainer.appendChild(skillBar);
  });

  skillsSection.appendChild(skillBarsContainer);

  // Add CSS for skill bars
  const skillBarStyles = `
        .skill-bars {
            max-width: 600px;
            margin: 0 auto;
        }
        .skill-bar {
            margin-bottom: 25px;
        }
        .skill-info {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            font-size: 14px;
            color: #ffffff;
        }
        .skill-progress {
            height: 8px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 4px;
            overflow: hidden;
        }
        .skill-progress-bar {
            height: 100%;
            background: linear-gradient(45deg, #00d4ff, #7b68ff);
            width: 0%;
            transition: width 2s ease-in-out;
            border-radius: 4px;
        }
    `;

  const skillStyleSheet = document.createElement("style");
  skillStyleSheet.textContent = skillBarStyles;
  document.head.appendChild(skillStyleSheet);

  // Animate skill bars on scroll
  const skillBarsObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressBars = entry.target.querySelectorAll(
          ".skill-progress-bar"
        );
        progressBars.forEach((bar) => {
          const level = bar.getAttribute("data-level");
          setTimeout(() => {
            bar.style.width = level + "%";
          }, 200);
        });
        skillBarsObserver.unobserve(entry.target);
      }
    });
  });

  skillBarsObserver.observe(skillBarsContainer);
}

createSkillBars();

// Add testimonials section
function createTestimonials() {
  const testimonials = [
    {
      name: "Professor Sharma",
      role: "CSE Faculty, RGPV",
      text: "Anish has shown strong dedication towards learning new technologies. His projects demonstrate creativity and problem-solving skills.",
      rating: 5,
    },
    {
      name: "Ravi Patel",
      role: "Team Lead, Hackathon Project",
      text: "Working with Anish was a great experience. He is a quick learner, collaborative, and always brings fresh ideas to the table.",
      rating: 5,
    },
    {
      name: "Priya Singh",
      role: "Peer Developer",
      text: "Anish’s MERN stack knowledge and his ability to build full-stack applications from scratch impressed me a lot.",
      rating: 5,
    },
  ];

  const testimonialsHTML = `
        <section class="section testimonials">
            <div class="container">
                <h2 class="section-title">What People <span>Say</span></h2>
                <div class="testimonials-slider">
                    ${testimonials
                      .map(
                        (testimonial, index) => `
                        <div class="testimonial-card ${
                          index === 0 ? "active" : ""
                        }">
                            <div class="stars">
                                ${"★".repeat(testimonial.rating)}
                            </div>
                            <p>"${testimonial.text}"</p>
                            <div class="client-info">
                                <h4>${testimonial.name}</h4>
                                <span>${testimonial.role}</span>
                            </div>
                        </div>
                    `
                      )
                      .join("")}
                </div>
                <div class="slider-controls">
                    ${testimonials
                      .map(
                        (_, index) => `
                        <button class="slider-dot ${
                          index === 0 ? "active" : ""
                        }" data-slide="${index}"></button>
                    `
                      )
                      .join("")}
                </div>
            </div>
        </section>
    `;

  // Insert testimonials before contact section
  const contactSection = document.querySelector("#contact");
  contactSection.insertAdjacentHTML("beforebegin", testimonialsHTML);

  // Add testimonial styles
  const testimonialStyles = `
        .testimonials {
            background: rgba(0, 0, 0, 0.2);
        }
        .testimonials-slider {
            position: relative;
            max-width: 800px;
            margin: 0 auto;
            overflow: hidden;
        }
        .testimonial-card {
            display: none;
            text-align: center;
            padding: 40px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .testimonial-card.active {
            display: block;
            animation: fadeIn 0.5s ease-in-out;
        }
        .stars {
            color: #ffdd44;
            font-size: 24px;
            margin-bottom: 20px;
        }
        .testimonial-card p {
            font-size: 18px;
            line-height: 1.6;
            margin-bottom: 30px;
            font-style: italic;
        }
        .client-info h4 {
            color: #00d4ff;
            margin-bottom: 5px;
        }
        .client-info span {
            opacity: 0.8;
            font-size: 14px;
        }
        .slider-controls {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 30px;
        }
        .slider-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 2px solid #00d4ff;
            background: transparent;
            cursor: pointer;
            transition: all 0.3s;
        }
        .slider-dot.active {
            background: #00d4ff;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;

  const testimonialStyleSheet = document.createElement("style");
  testimonialStyleSheet.textContent = testimonialStyles;
  document.head.appendChild(testimonialStyleSheet);

  // Add slider functionality
  let currentSlide = 0;
  const slides = document.querySelectorAll(".testimonial-card");
  const dots = document.querySelectorAll(".slider-dot");

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
    currentSlide = index;
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  // Auto-slide testimonials
  setInterval(() => {
    currentSlide = (currentSlide + 1) % testimonials.length;
    showSlide(currentSlide);
  }, 5000);
}

createTestimonials();

// Add dark mode toggle
function createDarkModeToggle() {
  const toggleButton = document.createElement("button");
  toggleButton.className = "dark-mode-toggle";
  toggleButton.innerHTML = "🌙";
  toggleButton.style.cssText = `
        position: fixed;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(45deg, #00d4ff, #7b68ff);
        color: white;
        font-size: 20px;
        cursor: pointer;
        z-index: 1000;
        transition: all 0.3s;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    `;

  document.body.appendChild(toggleButton);

  let isDark = true;
  toggleButton.addEventListener("click", function () {
    if (isDark) {
      // Light mode
      document.body.style.background =
        "linear-gradient(135deg, #f8f9fa 0%, #e9ecef 50%, #dee2e6 100%)";
      document.body.style.color = "#333333";
      toggleButton.innerHTML = "☀️";

      // Update navbar
      const navbar = document.querySelector(".navbar");
      navbar.style.background = "rgba(255, 255, 255, 0.9)";
      navbar.style.color = "#333333";
    } else {
      // Dark mode
      document.body.style.background =
        "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)";
      document.body.style.color = "#ffffff";
      toggleButton.innerHTML = "🌙";

      // Reset navbar
      const navbar = document.querySelector(".navbar");
      navbar.style.background = "rgba(15, 15, 35, 0.9)";
      navbar.style.color = "#ffffff";
    }
    isDark = !isDark;
  });

  toggleButton.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-50%) scale(1.1)";
  });

  toggleButton.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(-50%) scale(1)";
  });
}

createDarkModeToggle();

// Add back to top button
function createBackToTopButton() {
  const backToTopBtn = document.createElement("button");
  backToTopBtn.innerHTML = "↑";
  backToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: linear-gradient(45deg, #00d4ff, #7b68ff);
        color: white;
        font-size: 20px;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    `;

  document.body.appendChild(backToTopBtn);

  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      backToTopBtn.style.opacity = "1";
      backToTopBtn.style.visibility = "visible";
    } else {
      backToTopBtn.style.opacity = "0";
      backToTopBtn.style.visibility = "hidden";
    }
  });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  backToTopBtn.addEventListener("mouseenter", function () {
    this.style.transform = "scale(1.1)";
  });

  backToTopBtn.addEventListener("mouseleave", function () {
    this.style.transform = "scale(1)";
  });
}

createBackToTopButton();

// Add cursor trail effect
function createCursorTrail() {
  const trail = [];
  const trailLength = 10;

  for (let i = 0; i < trailLength; i++) {
    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.style.cssText = `
            position: fixed;
            width: ${8 - i * 0.5}px;
            height: ${8 - i * 0.5}px;
            background: rgba(0, 212, 255, ${0.8 - i * 0.08});
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
        `;
    document.body.appendChild(dot);
    trail.push(dot);
  }

  document.addEventListener("mousemove", function (e) {
    trail.forEach((dot, index) => {
      setTimeout(() => {
        dot.style.left = e.clientX + "px";
        dot.style.top = e.clientY + "px";
      }, index * 20);
    });
  });
}

createCursorTrail();

// Add loading screen
function createLoadingScreen() {
  const loader = document.createElement("div");
  loader.className = "loading-screen";
  loader.innerHTML = `
        <div class="loader">
            <div class="loader-circle"></div>
            <h2>Welcome to My Portfolio</h2>
            <p>Loading amazing content...</p>
        </div>
    `;
  loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    `;

  const loaderStyles = `
        .loader {
            text-align: center;
        }
        .loader-circle {
            width: 60px;
            height: 60px;
            border: 4px solid rgba(0, 212, 255, 0.3);
            border-top: 4px solid #00d4ff;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 20px;
        }
        .loader h2 {
            color: #00d4ff;
            margin-bottom: 10px;
            font-size: 24px;
        }
        .loader p {
            color: #ffffff;
            opacity: 0.8;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;

  const loaderStyleSheet = document.createElement("style");
  loaderStyleSheet.textContent = loaderStyles;
  document.head.appendChild(loaderStyleSheet);

  document.body.appendChild(loader);

  // Hide loader after 2 seconds
  setTimeout(() => {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.remove();
    }, 500);
  }, 2000);
}

createLoadingScreen();

// Initialize everything when page loads
window.addEventListener("load", function () {
  console.log("🚀 Portfolio fully loaded with all enhancements!");

  // Add welcome message
  setTimeout(() => {
    if (window.innerWidth > 768) {
      const welcomeToast = document.createElement("div");
      welcomeToast.innerHTML = "👋 Welcome to my portfolio!";
      welcomeToast.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: linear-gradient(45deg, #00d4ff, #7b68ff);
                color: white;
                padding: 15px 20px;
                border-radius: 10px;
                font-size: 14px;
                z-index: 1000;
                animation: slideInRight 0.5s ease;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            `;

      const toastAnimation = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;

      const toastStyleSheet = document.createElement("style");
      toastStyleSheet.textContent = toastAnimation;
      document.head.appendChild(toastStyleSheet);

      document.body.appendChild(welcomeToast);

      setTimeout(() => {
        welcomeToast.style.animation = "slideInRight 0.5s ease reverse";
        setTimeout(() => welcomeToast.remove(), 500);
      }, 3000);
    }
  }, 2500);
});
