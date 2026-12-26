import { currentProject, renderProject, initProjects } from './projects.js'
import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  // Typing Effect
  const typingTexts = {
    en: ["XuanNhat", "an AI & Robotics Engineer"],
    vi: ["Xuân Nhật", "kỹ sư AI và Robotics"]
  };
  let texts = typingTexts['en'];
  let count = 0;
  let index = 0;
  let currentText = '';
  let letter = '';
  let isDeleting = false;

  const typingElement = document.querySelector('.typing-text');

  function type() {
    if (count === texts.length) {
      count = 0;
    }
    currentText = texts[count];

    if (isDeleting) {
      letter = currentText.slice(0, --index);
    } else {
      letter = currentText.slice(0, ++index);
    }

    typingElement.textContent = letter;

    let typeSpeed = 100;

    if (isDeleting) {
      typeSpeed /= 2;
    }

    if (!isDeleting && letter.length === currentText.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end
    } else if (isDeleting && letter.length === 0) {
      isDeleting = false;
      count++;
      typeSpeed = 500; // Pause before next word
    }

    setTimeout(type, typeSpeed);
  }

  // Start typing effect
  setTimeout(type, 1000);

  // Dark Mode Toggle
  const darkModeBtn = document.querySelector('.btn-outline[aria-label="Toggle Dark Mode"]');
  const icon = darkModeBtn.querySelector('i');

  // Check system preference or localStorage
  if (localStorage.getItem('theme') === 'dark' ||
    (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-mode');
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }

  darkModeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      icon.classList.remove('fa-sun');
      icon.classList.add('fa-moon');
      localStorage.setItem('theme', 'dark');
    } else {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
      localStorage.setItem('theme', 'light');
    }
  });

  // --- 1. Interactive Neural Network Background ---
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      width = canvas.width = window.innerWidth;
      const hero = document.getElementById('hero');
      height = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
    }
    
    window.addEventListener('resize', resize);
    resize();

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.radius = Math.random() * 2 + 1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.fill();
      }
    }

    for (let i = 0; i < 70; i++) particles.push(new Particle());

    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      const hero = document.getElementById('hero');
      if (hero && hero.style.display !== 'none') {
         // calculate y relative to hero if page scrolls, but hero is 100vh and fixed top when active usually.
         mouse.y = e.clientY + window.scrollY; 
      }
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(245, 158, 11, ${1 - dist/120})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Connect to mouse
        const dxM = particles[i].x - mouse.x;
        const dyM = particles[i].y - mouse.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < 160) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distM/160})`; // Blue line to mouse
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // --- 2. Spotlight Hover Effect (thay cho 3D Tilt) ---
  const spotlightElements = document.querySelectorAll('.skill-category, .article-item');
  spotlightElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --- 3. Magnetic Buttons ---
  const magneticElements = document.querySelectorAll('.cta-btn, .social-links a, .nav-links a');
  const floatingNav = document.querySelector('.floating-nav');
  const reveals = document.querySelectorAll('.reveal');
  let lastScrollY = window.scrollY;

  window.addEventListener('scroll', () => {
    // Reveal animations
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('visible');
      }
    });

    // Smart Floating Nav (Hide on scroll down, show on scroll up)
    if (floatingNav) {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        // Scrolling down -> hide
        floatingNav.style.transform = 'translate(-50%, -150%)';
      } else {
        // Scrolling up -> show
        floatingNav.style.transform = 'translate(-50%, 0)';
      }
    }
    lastScrollY = window.scrollY;
  });

  magneticElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      el.style.transition = 'none';
      el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      el.style.transform = `translate(0px, 0px)`;
    });
  });

  // --- NAVIGATION LOGIC ---
  
  const tabContainer = document.querySelector('.tab-container');
  const heroSection = document.querySelector('#hero');
  const tabContents = document.querySelectorAll('.tab-content');
  const navLinks = document.querySelectorAll('.nav-links a');
  const navIndicator = document.querySelector('.nav-indicator');

  function updateNavIndicator(activeLink) {
    if (!navIndicator) return;
    if (activeLink) {
      const parentRect = activeLink.closest('.nav-links').getBoundingClientRect();
      const linkRect = activeLink.getBoundingClientRect();
      
      navIndicator.style.width = `${linkRect.width}px`;
      navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
      navIndicator.style.opacity = '1';
    } else {
      navIndicator.style.opacity = '0';
      navIndicator.style.width = '0px';
    }
  }

  const homeTitle = document.title
  function showRoute() {
    const slug = currentProject()
    const hash = location.hash.slice(1)
    const tab = slug ? 'projects' : [...navLinks].find(link => link.dataset.tab === hash)?.dataset.tab
    const home = !tab && hash !== 'contact'
    const activeId = slug ? 'project-detail' : tab
    document.title = homeTitle
    if (slug) renderProject(slug, currentLang)
    heroSection.style.display = home ? 'flex' : 'none'
    tabContainer.style.display = home ? 'none' : 'block'
    tabContainer.classList.toggle('visible', !home)
    tabContents.forEach(content => content.classList.toggle('active', content.id === activeId))
    navLinks.forEach(link => link.classList.toggle('active', link.dataset.tab === tab))
    updateNavIndicator(document.querySelector('.nav-links a.active'))
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (slug) document.querySelector('#project-detail h1').focus({ preventScroll: true })
    if (home) window.dispatchEvent(new Event('resize'))
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="/#"], a.work-item')
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (link.hash === '#contact' && tabContainer.classList.contains('visible')) {
      const contact = document.getElementById('contact')
      window.scrollTo({ top: contact.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' })
      return
    }
    if (link.href !== location.href) history.pushState(null, '', link.href)
    showRoute()
  })
  window.addEventListener('popstate', showRoute)

  // Language Toggle
  const translations = {
    en: {
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.activity": "Activity",
      "nav.about": "About",
      "nav.contact": "Contact Me",
      "hero.greeting": "Hi! I'm",
      "hero.subtitle": "I'm passionate about Artificial Intelligence and building intelligent solutions that create real-world impact. I enjoy developing AI-powered applications, exploring emerging technologies, and continuously expanding my skills through hands-on projects.",
      "hero.explore": "Explore Projects",
      "hero.cv": "Download CV",
      "activity.title": "My Activity & Achievements",
      "activity.act1": "First Prize in AI Application Competition at UTC",
      "activity.desc1": "<strong>Role: Team Leader | Project: AI-Powered BIM Automation</strong><br><br>DYLIGHT TOOL integrates Claude AI, Model Context Protocol (MCP), Dynamo, Python and the Autodesk Revit API. Engineers can query bridge models in Vietnamese, automate parametric design, extract quantities, summarize materials and check BIM documentation before submitting a bid.<br><br>In trials, the team reduced programming time for automation tasks by <strong>60–80%</strong>. Quantity takeoff and reporting took <strong>15–30 minutes</strong>, down from 1–2 working days. Checking BIM documentation for completeness took <strong>under 5 minutes</strong>, down from half a working day.",
      "activity.vid1": "Automatic bridge design based on requirements",
      "activity.vid2": "Automatic bridge quantity extraction to Excel",
      "activity.vid3": "Automatic construction cost calculation",
      "activity.act2": "Completed DeepLearning.AI Generative AI Specialization",
      "activity.desc2": "Mastered the lifecycle of Generative AI, including model selection, fine-tuning with PEFT (LoRA), and deployment using AWS Sagemaker.",
      "activity.viewMore": "View Certificate",
      "skills.title": "My Skills",
      "skills.technical": "Technical Skills",
      "skills.languages": "Programming Languages",
      "skills.engineering": "Engineering Software",
      "skills.robotics": "Robotics & Embedded Systems",
      "skills.ai": "AI & Machine Learning",
      "skills.simulation": "Simulation",
      "skills.tools": "Backend & Tools",
      "skills.basic": "Basic",
      "skills.kinematics": "Kinematics",
      "skills.soft": "Soft Skills",
      "soft.problem": "Problem Solving",
      "soft.teamwork": "Teamwork",
      "soft.communication": "Communication",
      "soft.time": "Time Management",
      "soft.adapt": "Adaptability",
      "subscribe.title": "Stay up to date",
      "subscribe.desc": "Get notified when I publish something new about AI, and unsubscribe at any time.",
      "subscribe.btn": "Join",
      "projects.title": "Personal Projects",
      "projects.all": "All",
      "projects.empty": "No projects in this category yet.",
      "projects.reset": "View all projects",
      "projects.present": "2024 — Present",
      "about.title": "About Me",
      "about.desc": "I am an Artificial Intelligence Engineering student with a strong passion for AI and software development. Through academic and personal projects, I have gained hands-on experience in building intelligent applications, working with Machine Learning models, and solving real-world problems. I am always eager to learn, enhance my technical skills, and contribute to innovative projects. My goal is to build a successful career in AI Engineering and create technology products that deliver practical value.",
      "about.info.title": "Personal Information",
      "about.info.name": "Full Name:",
      "about.info.age": "Age:",
      "about.info.address": "Address:",
      "about.info.address_val": "Hanoi, Vietnam",
      "about.info.lang": "Languages:",
      "about.info.lang_val": "Vietnamese, English",
      "about.edu.title": "Education",
      "about.edu.uni": "University:",
      "about.edu.uni_val": "University of Transport and Communications (UTC)",
      "about.edu.major": "Major:",
      "about.edu.major_val": "AI and Robotics Engineering",
      "about.cert.title": "Certifications",
      "about.cert.name": "DeepLearning.AI Generative AI Specialization",
      "about.hobby.title": "Personality & Interests",
      "about.hobby.trait": "Personality:",
      "about.hobby.trait_val": "Sociable, Friendly, Humorous",
      "about.hobby.interest": "Hobbies:",
      "about.hobby.interest_val": "Playing Sports, Exploring Technology",
      "about.contact.title": "Contact",
      "contact.title": "Contact Me",
      "contact.desc": "Feel free to reach out for collaborations or just a friendly chat!",
      "contact.btn": "Send Email",
      "footer.text": "AI Engineer Portfolio."
    },
    vi: {
      "nav.skills": "Kỹ năng",
      "nav.projects": "Dự án",
      "nav.activity": "Hoạt động",
      "nav.about": "Về tôi",
      "nav.contact": "Liên hệ",
      "hero.greeting": "Xin chào! Tôi là",
      "hero.subtitle": "Tôi đam mê Trí tuệ Nhân tạo và việc xây dựng các giải pháp thông minh mang lại tác động thực tế. Tôi thích phát triển các ứng dụng tích hợp AI, khám phá các công nghệ mới nổi và không ngừng mở rộng kỹ năng của mình thông qua các dự án thực tế.",
      "hero.explore": "Khám phá Dự án",
      "hero.cv": "Tải CV",
      "activity.title": "Hoạt động & Thành tích",
      "activity.act1": "Giải nhất cuộc thi Ứng dụng AI vào mọi lĩnh vực UTC",
      "activity.desc1": "<strong>Vai trò: Nhóm trưởng | Đề tài: AI-Powered BIM Automation</strong><br><br>DYLIGHT TOOL tích hợp Claude AI, Model Context Protocol (MCP), Dynamo, Python và Autodesk Revit API. Kỹ sư có thể truy vấn mô hình cầu bằng tiếng Việt, tự động hóa thiết kế tham số, bóc tách khối lượng, thống kê vật liệu và kiểm tra hồ sơ BIM trước khi nộp thầu.<br><br>Trong thử nghiệm, nhóm giảm được <strong>60–80%</strong> thời gian lập trình tự động hóa. Thời gian bóc tách khối lượng và tổng hợp dữ liệu giảm từ 1–2 ngày công xuống <strong>15–30 phút</strong>. Việc kiểm tra tính đầy đủ của hồ sơ BIM giảm từ nửa ngày làm việc xuống <strong>dưới 5 phút</strong>.",
      "activity.vid1": "Tự động thiết kế cầu theo yêu cầu",
      "activity.vid2": "Tự động bóc tách khối lượng cầu ra Excel",
      "activity.vid3": "Tự tính giá thi công",
      "activity.act2": "Hoàn thành Chứng chỉ DeepLearning.AI Generative AI",
      "activity.desc2": "Nắm vững vòng đời của Generative AI, từ việc chọn mô hình, fine-tuning bằng LoRA cho đến triển khai lên hệ thống AWS Sagemaker.",
      "activity.viewMore": "Xem chứng chỉ",
      "skills.title": "Kỹ năng của tôi",
      "skills.technical": "Kỹ năng chuyên môn",
      "skills.languages": "Ngôn ngữ lập trình",
      "skills.engineering": "Phần mềm kỹ thuật",
      "skills.robotics": "Robot và hệ thống nhúng",
      "skills.ai": "AI và học máy",
      "skills.simulation": "Mô phỏng",
      "skills.tools": "Backend và công cụ",
      "skills.basic": "Cơ bản",
      "skills.kinematics": "Động học",
      "skills.soft": "Kỹ năng mềm",
      "soft.problem": "Giải quyết vấn đề",
      "soft.teamwork": "Làm việc nhóm",
      "soft.communication": "Giao tiếp",
      "soft.time": "Quản lý thời gian",
      "soft.adapt": "Thích nghi nhanh",
      "subscribe.title": "Nhận thông báo mới",
      "subscribe.desc": "Nhận thông báo khi tôi xuất bản bài viết mới về AI, bạn có thể hủy đăng ký bất cứ lúc nào.",
      "subscribe.btn": "Tham gia",
      "projects.title": "Dự án cá nhân",
      "projects.all": "Tất cả",
      "projects.empty": "Chưa có dự án nào trong mục này.",
      "projects.reset": "Xem tất cả dự án",
      "projects.present": "2024 — Hiện tại",
      "about.title": "Về tôi",
      "about.desc": "Tôi là sinh viên ngành Kỹ thuật Trí tuệ Nhân tạo với niềm yêu thích dành cho AI và phát triển phần mềm. Thông qua các dự án học tập và cá nhân, tôi đã tích lũy kinh nghiệm thực hành trong việc xây dựng ứng dụng thông minh, làm việc với các mô hình Machine Learning và giải quyết các bài toán thực tế. Tôi luôn sẵn sàng học hỏi, nâng cao kỹ năng chuyên môn và tham gia vào những dự án đổi mới. Mục tiêu của tôi là phát triển sự nghiệp trong lĩnh vực AI Engineering và tạo ra các sản phẩm công nghệ mang lại giá trị thực tiễn.",
      "about.info.title": "Thông tin cá nhân",
      "about.info.name": "Họ tên:",
      "about.info.age": "Tuổi:",
      "about.info.address": "Địa chỉ:",
      "about.info.address_val": "Hà Nội",
      "about.info.lang": "Ngôn ngữ:",
      "about.info.lang_val": "Tiếng Việt, Tiếng Anh",
      "about.edu.title": "Học vấn",
      "about.edu.uni": "Trường:",
      "about.edu.uni_val": "Đại học Giao thông vận tải",
      "about.edu.major": "Chuyên ngành:",
      "about.edu.major_val": "Kỹ thuật Trí tuệ nhân tạo và Robot",
      "about.cert.title": "Chứng chỉ",
      "about.cert.name": "Khóa học DeepLearning.AI Generative AI",
      "about.hobby.title": "Tính cách & Sở thích",
      "about.hobby.trait": "Tính cách:",
      "about.hobby.trait_val": "Hòa đồng, Thân thiện, Vui tính",
      "about.hobby.interest": "Sở thích:",
      "about.hobby.interest_val": "Chơi thể thao, Tìm hiểu công nghệ",
      "about.contact.title": "Liên hệ",
      "contact.title": "Liên hệ",
      "contact.desc": "Đừng ngại liên hệ với tôi để hợp tác hoặc chỉ để trò chuyện nhé!",
      "contact.btn": "Gửi Email",
      "footer.text": "AI Engineer Portfolio."
    }
  };

  const langBtn = document.getElementById('lang-toggle');
  let currentLang = localStorage.getItem('lang') || 'en';

  function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    updateProjects(lang)
    localStorage.setItem('lang', lang);
    langBtn.textContent = lang === 'en' ? 'VI' : 'EN';

    texts = typingTexts[lang];
    if (count >= texts.length) count = 0;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });
  }

  const updateProjects = initProjects()
  setLanguage(currentLang);
  showRoute();

  langBtn.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'vi' : 'en');
    const slug = currentProject()
    if (slug) renderProject(slug, currentLang)
    updateNavIndicator(document.querySelector('.nav-links a.active'))
  });
});
