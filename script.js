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
