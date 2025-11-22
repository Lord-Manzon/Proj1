// Sample projects data
const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce website with shopping cart and payment integration.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Weather App",
    description:
      "Real-time weather application using OpenWeather API with dynamic backgrounds.",
    tags: ["JavaScript", "API", "CSS"],
  },
  {
    title: "Task Manager",
    description:
      "A productivity app to manage daily tasks with local storage persistence.",
    tags: ["JavaScript", "LocalStorage", "HTML/CSS"],
  },
  {
    title: "Blog Platform",
    description:
      "A responsive blogging platform with markdown support and user authentication.",
    tags: ["React", "Firebase", "Tailwind"],
  },
  {
    title: "Social Media Dashboard",
    description:
      "Dashboard to manage multiple social media accounts in one place.",
    tags: ["Vue.js", "REST API", "Charts"],
  },
  {
    title: "Music Player",
    description:
      "Interactive music player with playlist management and visualizer.",
    tags: ["JavaScript", "Web Audio API", "Bootstrap"],
  },
];

// Load projects on page load
document.addEventListener("DOMContentLoaded", () => {
  loadProjects();
  setupContactForm();
  setupSmoothScroll();
});

// Function to load and display projects
function loadProjects() {
  const projectsGrid = document.getElementById("projectsGrid");

  projects.forEach((project, index) => {
    const projectCard = createProjectCard(project, index);
    projectsGrid.appendChild(projectCard);
  });
}

// Function to create a project card element
function createProjectCard(project, index) {
  const card = document.createElement("div");
  card.className = "project-card";
  card.style.animation = `fadeIn 0.5s ease-out ${index * 0.1}s both`;

  const emoji = ["🛍️", "🌤️", "✓", "📝", "📊", "🎵"][index % 6];

  card.innerHTML = `
        <div class="project-image">${emoji}</div>
        <div class="project-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">
                ${project.tags
                  .map((tag) => `<span class="tag">${tag}</span>`)
                  .join("")}
            </div>
        </div>
    `;

  card.addEventListener("click", () => {
    alert(`Learn more about ${project.title}!`);
  });

  return card;
}

// Function to setup contact form
function setupContactForm() {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");
    const name = inputs[0].value;
    const email = inputs[1].value;
    const message = inputs[2].value;

    // Validate
    if (!name || !email || !message) {
      alert("Please fill in all fields");
      return;
    }

    // Simulate form submission
    console.log("Form submitted:", { name, email, message });
    alert(`Thank you, ${name}! Your message has been sent.`);

    // Reset form
    form.reset();
  });
}

// Smooth scrolling for navigation links
function setupSmoothScroll() {
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Also handle the "View My Work" button
  const viewWorkBtn = document.querySelector(".btn-primary");
  if (viewWorkBtn) {
    viewWorkBtn.addEventListener("click", (e) => {
      e.preventDefault();
      document
        .getElementById("projects")
        .scrollIntoView({ behavior: "smooth" });
    });
  }
}

// Add animation for fade-in effect
const style = document.createElement("style");
style.innerHTML = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Optional: Add scroll reveal effect for sections
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
      section.style.opacity = "1";
    }
  });
});
