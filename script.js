const hamburger = document.querySelector(".hamburger")
const navLinks = document.querySelector(".nav-links")

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active")

    const spans = hamburger.querySelectorAll("span")
    spans[0].style.transform = navLinks.classList.contains("active") ? "rotate(45deg) translateY(10px)" : "none"
    spans[1].style.opacity = navLinks.classList.contains("active") ? "0" : "1"
    spans[2].style.transform = navLinks.classList.contains("active") ? "rotate(-45deg) translateY(-10px)" : "none"
  })

  // Close menu when link is clicked
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active")
      hamburger.querySelectorAll("span").forEach((span) => {
        span.style.transform = "none"
        span.style.opacity = "1"
      })
    })
  })
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Navbar Background Change on Scroll
const navbar = document.querySelector(".navbar")
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(13, 17, 23, 0.98)"
    navbar.style.boxShadow = "0 10px 40px rgba(0, 217, 255, 0.2)"
  } else {
    navbar.style.background = "rgba(13, 17, 23, 0.95)"
    navbar.style.boxShadow = "0 10px 40px rgba(0, 217, 255, 0.15)"
  }
})

// Active Link Highlighting
window.addEventListener("scroll", () => {
  let current = ""
  const sections = document.querySelectorAll("section")

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.style.color = ""
    if (link.getAttribute("href").slice(1) === current) {
      link.style.color = "#00d9ff"
    }
  })
})

// Contact Form Handling
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault()

    const nameInput = this.querySelector('input[type="text"]')
    const emailInput = this.querySelector('input[type="email"]')
    const messageInput = this.querySelector("textarea")

    const name = nameInput ? nameInput.value : ""
    const email = emailInput ? emailInput.value : ""
    const message = messageInput ? messageInput.value : ""

    if (!name.trim() || !email.trim() || !message.trim()) {
      showNotification("Iltimos, barcha maydonlarni to'ldiring!", "error")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      showNotification("Iltimos, to'g'ri email manzilingizni kiriting!", "error")
      return
    }

    const contactData = {
      name: name,
      email: email,
      message: message,
      timestamp: new Date().toLocaleString("uz-UZ"),
    }

    // Get existing data or create new array
    const allContacts = JSON.parse(localStorage.getItem("contacts")) || []
    allContacts.push(contactData)
    localStorage.setItem("contacts", JSON.stringify(allContacts))

    showNotification("Xabaringiz muvaffaqiyatli yuborildi! Rahmat!", "success")

    // Reset form
    this.reset()
  })
}

function showNotification(message, type) {
  const notification = document.createElement("div")
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === "success" ? "rgba(0, 255, 136, 0.9)" : "rgba(247, 37, 77, 0.9)"};
    color: ${type === "success" ? "#0d1117" : "white"};
    border-radius: 10px;
    font-weight: 600;
    z-index: 2000;
    animation: slideIn 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  `

  notification.textContent = message
  document.body.appendChild(notification)

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease"
    setTimeout(() => notification.remove(), 300)
  }, 3000)
}

const style = document.createElement("style")
style.textContent = `
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideOut {
    from {
      opacity: 1;
      transform: translateX(0);
    }
    to {
      opacity: 0;
      transform: translateX(100px);
    }
  }
`
document.head.appendChild(style)

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe skill cards and about content
document.querySelectorAll(".skill-card, .about-content p").forEach((el) => {
  el.style.opacity = "0"
  el.style.transform = "translateY(20px)"
  el.style.transition = "all 0.6s ease"
  observer.observe(el)
})
