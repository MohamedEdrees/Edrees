document.documentElement.classList.add('js');
document.addEventListener("DOMContentLoaded", () => {
  // قائمة الموبايل
  const menuBtn = document.getElementById("menuBtn");
  const nav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    })
  );

  // ظل الهيدر عند النزول
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });

  // ظهور الأقسام عند الوصول إليها
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // مراحل تنقية المياه السبع
  const stages = [
    ["المرحلة الأولى: رواسب", "تحجز الشوائب والرواسب الظاهرة في المياه، وتحمي المراحل التالية من الانسداد."],
    ["المرحلة الثانية: كربون نشط", "يمتص الكلور والمواد العضوية المسببة للطعم والرائحة غير المرغوبة."],
    ["المرحلة الثالثة: كربون مضغوط", "يكمل إزالة الكلور والشوائب الدقيقة قبل وصول المياه إلى غشاء التناضح العكسي."],
    ["المرحلة الرابعة: RO", "غشاء التناضح العكسي يفصل الأملاح والمعادن الزائدة والشوائب الدقيقة عن المياه."],
    ["المرحلة الخامسة: كربون بعد التخزين", "ينقي المياه بعد خروجها من خزان التخزين ويحسّن طعمها قبل الاستخدام."],
    ["المرحلة السادسة: معادن", "تضيف معادن مفيدة إلى المياه بعد تنقيتها."],
    ["المرحلة السابعة: قلوي", "المرحلة الأخيرة، توازن درجة حموضة المياه لتصل إليك جاهزة للاستخدام."],
  ];
  const tabs = document.querySelectorAll(".stage");
  const title = document.getElementById("stageTitle");
  const text = document.getElementById("stageText");
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      const [t, p] = stages[Number(tab.dataset.stage)];
      title.textContent = t;
      text.textContent = p;
    })
  );

  document.getElementById("year").textContent = new Date().getFullYear();
  console.log("إدريس للتجهيزات المائية: تم تحميل الملفات بنجاح.");
});

// ===== Motion graphics =====
document.addEventListener("DOMContentLoaded", () => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // شريط تقدم القراءة
  const progress = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }, { passive: true });

  // فقاعات صاعدة في الهيرو
  const bubbles = document.getElementById("bubbles");
  if (bubbles && !reduced) {
    for (let i = 0; i < 26; i++) {
      const b = document.createElement("span");
      const size = 8 + Math.random() * 42;
      b.className = "bubble";
      b.style.width = b.style.height = size + "px";
      b.style.left = Math.random() * 100 + "%";
      b.style.animationDuration = 7 + Math.random() * 9 + "s";
      b.style.animationDelay = -Math.random() * 12 + "s";
      bubbles.appendChild(b);
    }
  }

  // دخول متدرج للكروت
  document.querySelectorAll(".services,.features,.sectors,.process").forEach((group) => {
    [...group.children].forEach((child, i) => child.style.setProperty("--d", i * 0.12 + "s"));
  });

  // عدّادات الهيرو
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    if (reduced) { el.textContent = target; return; }
    const start = performance.now(), dur = 1500;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  // تشغيل تلقائي لمراحل التنقية مع خط السريان
  const tabs = [...document.querySelectorAll(".stage")];
  const fill = document.getElementById("flowFill");
  const drop = document.getElementById("flowDrop");
  const panel = document.getElementById("stagePanel");
  let current = 0, timer = null, resumeAt = 0, programmatic = false;

  const showStage = (i) => {
    current = i;
    programmatic = true;
    tabs[i].click();
    programmatic = false;
    const pct = ((i + 1) / tabs.length) * 100;
    fill.parentElement.style.setProperty("--p", pct);
    panel.classList.remove("swap");
    void panel.offsetWidth;
    panel.classList.add("swap");
  };
  tabs.forEach((tab, i) => tab.addEventListener("click", () => {
    if (!programmatic) { resumeAt = Date.now() + 10000; showStage(i); }
  }));

  if (!reduced) {
    const stageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !timer) {
          timer = setInterval(() => {
            if (Date.now() >= resumeAt) showStage((current + 1) % tabs.length);
          }, 2400);
        } else if (!entry.isIntersecting && timer) {
          clearInterval(timer);
          timer = null;
        }
      });
    }, { threshold: 0.25 });
    stageObserver.observe(document.getElementById("stages"));
  }
});

  // شاشة تحميل باللوجو عند فتح الموقع والتنقل بين الأقسام
  const preloader = document.getElementById("preloader");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (preloader) {
    const hidePreloader = () => preloader.classList.add("hide");
    if (reducedMotion) hidePreloader();
    else setTimeout(hidePreloader, 900);
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target || reducedMotion) return;
        event.preventDefault();
        preloader.classList.remove("hide");
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
          hidePreloader();
        }, 550);
      });
    });
  }

  // أسئلة شائعة: أكورديون
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-q");
    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });

  // طلب استشارة: رسالة واتساب جاهزة للمبيعات والاستشارات
  const consultForm = document.getElementById("consultForm");
  if (consultForm) {
    consultForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("consultName").value.trim();
      const phone = document.getElementById("consultPhone").value.trim();
      const type = document.getElementById("consultType").value;
      const msg = document.getElementById("consultMsg").value.trim();
      const lines = ["طلب استشارة من موقع شركة إدريس للتجهيزات المائية"];
      if (name) lines.push("الاسم: " + name);
      if (phone) lines.push("رقم الموبايل: " + phone);
      lines.push("نوع الاستخدام: " + type);
      if (msg) lines.push("الاحتياج: " + msg);
      window.open("https://wa.me/201009656747?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }
