// Theme toggle dark/light
const toggleBtn = document.getElementById("toggle-theme");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Theme color switcher
const themeSwitch = document.getElementById('theme-switch');
const htmlRoot = document.documentElement;
themeSwitch.addEventListener('change', () => {
  const theme = themeSwitch.value;
  if (theme === 'default') {
    htmlRoot.removeAttribute('data-theme');
  } else {
    htmlRoot.setAttribute('data-theme', theme);
  }
  localStorage.setItem('site-theme', theme);
});
const savedTheme = localStorage.getItem('site-theme') || 'default';
themeSwitch.value = savedTheme;
if (savedTheme !== 'default') {
  htmlRoot.setAttribute('data-theme', savedTheme);
}

// i18n translations
const langSwitch = document.getElementById("lang-switch");
const translations = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_projects: "Projects",
    nav_services: "Services",
    nav_skills: "Skills",
    nav_blog: "Blog",
    nav_contact: "Contact",
    title: "⭐️ Starry Portfolio",
    hero_heading: "Hello, I’m a Web Developer",
    hero_subheading: "I build modern, responsive websites with a sprinkle of ✨.",
    about_heading: "About Me",
    about_text: "Creative coder with a passion for clean UI and smooth UX.",
    projects_heading: "Projects",
    services_heading: "Services",
    service1: "Web Development",
    service2: "UI/UX Design",
    service3: "Consulting & Optimization",
    skills_heading: "Skills",
    blog_heading: "Blog",
    blog_post1_title: "Getting Started with Web Development",
    blog_post1_excerpt: "Learn the basics of HTML, CSS and JavaScript in this beginner‑friendly guide.",
    blog_post2_title: "Designing User‑Friendly Interfaces",
    blog_post2_excerpt: "Tips & tricks for creating intuitive UI/UX that users love.",
    contact_heading: "Contact Me",
    contact_name: "Name",
    contact_email: "Email",
    contact_message: "Message",
    contact_send: "Send Message",
    gallery_heading: "Gallery",
    testimonials_heading: "Testimonials",
    footer: "© 2025 Starry Dev. Built with 💖"
  },
  th: {
    nav_home: "หน้าแรก",
    nav_about: "เกี่ยวกับฉัน",
    nav_projects: "โปรเจกต์",
    nav_services: "บริการ",
    nav_skills: "ทักษะ",
    nav_blog: "บล็อก",
    nav_contact: "ติดต่อ",
    title: "⭐️ พอร์ตโฟลิโอสตาร์รี่",
    hero_heading: "สวัสดีครับ, ผมคือผู้พัฒนาเว็บ",
    hero_subheading: "ผมสร้างเว็บไซต์ที่ทันสมัย และตอบสนองได้ พร้อมกลิ่นอายของ ✨",
    about_heading: "เกี่ยวกับฉัน",
    about_text: "นักเขียนโค้ดที่สร้างสรรค์ ด้วยใจรัก UI ที่สะอาด และ UX ที่ลื่นไหล",
    projects_heading: "โปรเจกต์",
    services_heading: "บริการ",
    service1: "พัฒนาเว็บไซต์",
    service2: "ออกแบบ UI/UX",
    service3: "ให้คำปรึกษา & ปรับปรุง",
    skills_heading: "ทักษะ",
    blog_heading: "บล็อก",
    blog_post1_title: "เริ่มต้นการพัฒนาเว็บ",
    blog_post1_excerpt: "เรียนรู้พื้นฐาน HTML, CSS และ JavaScript สำหรับผู้เริ่มต้น.",
    blog_post2_title: "ออกแบบอินเทอร์เฟซที่เป็นมิตรต่อผู้ใช้",
    blog_post2_excerpt: "เคล็ดลับ & เทคนิคในการสร้าง UI/UX ที่ผู้ใช้รัก.",
    contact_heading: "ติดต่อฉัน",
    contact_name: "ชื่อ",
    contact_email: "อีเมล",
    contact_message: "ข้อความ",
    contact_send: "ส่งข้อความ",
    gallery_heading: "แกลเลอรี",
    testimonials_heading: "คำรับรอง",
    footer: "© 2025 Starry Dev. สร้างด้วย 💖"
  }
};

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}

let currentLang = localStorage.getItem("lang") || "en";
langSwitch.value = currentLang;
applyTranslations(currentLang);
langSwitch.addEventListener("change", e => {
  currentLang = e.target.value;
  localStorage.setItem("lang", currentLang);
  applyTranslations(currentLang);
});

// Modal project details
const projectData = {
  proj1: { title: "UI Gallery", desc: "A responsive UI component gallery.", link: "https://example.com/ui‑gallery", image: "images/mockup1.jpg" },
  proj2: { title: "Mobile App Concept", desc: "Concept of a mobile app with sleek UI.", link: "https://example.com/mobile‑app", image: "images/mockup2.jpg" },
  proj3: { title: "Web Dashboard", desc: "Dashboard web application for analytics.", link: "https://example.com/web‑dashboard", image: "images/mockup3.jpg" }
};

const modal = document.getElementById("project-modal");
const closeBtn = document.querySelector(".close-btn");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalLink = document.getElementById("modal-link");
const modalImage = document.getElementById("modal-image");

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-project-id");
    const data = projectData[id];
    if (data) {
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalLink.href = data.link;
      modalLink.textContent = "View Live";
      modalImage.src = data.image;
      modalImage.alt = data.title;
      modal.style.display = "block";
    }
  });
});
closeBtn.addEventListener("click", () => modal.style.display = "none");
window.addEventListener("click", event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// Lightbox Gallery logic
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox-overlay');
const lightboxImg = document.querySelector('.lightbox-image');
const btnClose = document.querySelector('.lightbox-close');
const btnPrev = document.querySelector('.lightbox-controls .prev');
const btnNext = document.querySelector('.lightbox-controls .next');
let currentGroup = [];
let currentIndex = 0;

function openLightbox(group, index) {
  currentGroup = Array.from(document.querySelectorAll(`.gallery-item[data-gallery-group="${group}"]`));
  currentIndex = index;
  const img = currentGroup[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.style.display = 'flex';
}

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    const group = item.getAttribute('data-gallery-group');
    const groupItems = Array.from(document.querySelectorAll(`.gallery-item[data-gallery-group="${group}"]`));
    const idx = groupItems.indexOf(item);
    openLightbox(group, idx);
  });
});
btnClose.addEventListener('click', () => lightbox.style.display = 'none');
btnPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + currentGroup.length) % currentGroup.length;
  const img = currentGroup[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
});
btnNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % currentGroup.length;
  const img = currentGroup[currentIndex];
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
});

// Scroll reveal & skill fill & scrollspy
const revealSections = document.querySelectorAll('.about, .projects, .services, .skills, .blog, .contact, .gallery, .testimonials-slider');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.floating-nav a');

function revealOnScroll() {
  const trigger = window.innerHeight * 0.8;
  revealSections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < trigger) {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
      if (section.classList.contains('skills')) {
        document.querySelectorAll('.skill-fill').forEach(el => {
          el.style.width = el.getAttribute('data-fill');
        });
      }
    }
  });
}
function scrollSpy() {
  let scrollPosition = document.documentElement.scrollTop || document.body.scrollTop;
  sections.forEach(sec => {
    const top = sec.offsetTop - 80;
    const height = sec.offsetHeight;
    if (scrollPosition >= top && scrollPosition < top + height) {
      const id = sec.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}
window.addEventListener('scroll', () => {
  revealOnScroll();
  scrollSpy();
});
revealOnScroll();
scrollSpy();

// Back to top
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.style.display = 'block';
  } else {
    backToTop.style.display = 'none';
  }
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Testimonials gallery slider (Swiper)
const swiper = new Swiper('.swiper-container', {
  loop: true,
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  slidesPerView: 1,
  spaceBetween: 20,
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    }
  }
});
