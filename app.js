(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  const projects = {
    shop: {
      name: "Shop.mn",
      type: "01 / E-COMMERCE",
      symbol: "◇",
      summary: "Онлайн дэлгүүрт бараа нэмэхэд нэг үйлдэл хэрхэн тооцоолол болон шинэчлэгдсэн сагс болж хувирдгийг судална.",
      steps: [
        { title: "Бараа сонгох", text: "Хэрэглэгч дээл эсвэл малгайг сонгоод Нэмэх товч дарна. Энэ нь системд ирж буй эхний оролт юм.", tag: "USER CLICK EVENT" },
        { title: "Нийт үнийг тооцох", text: "JavaScript сонгосон барааны үнийг уншиж, сагсны тоо ширхэг болон нийт дүн дээр нэмнэ.", tag: "CART CALCULATION" },
        { title: "Сагсны төлөв шинэчлэх", text: "Тоо ширхэг, үнийн нийлбэр зэрэг мэдээлэл нэг төлөв болж хадгалагдана. Дараагийн үйлдэл энэ төлөв дээр нэмэгдэнэ.", tag: "STATE UPDATE" },
        { title: "Үр дүнг дэлгэцэд гаргах", text: "Шинэ нийт дүн болон барааны тоо хэрэглэгчид харагдана. Доорх демо дээр Нэмэх дарж өөрөө туршаарай.", tag: "LIVE CART OUTPUT" }
      ]
    },
    rental: {
      name: "RentalSystem",
      type: "02 / MANAGEMENT",
      symbol: "▤",
      summary: "Нэг системд түрээслэгч, байр эзэмшигч, админ гэсэн өөр үүрэгтэй хүмүүс хэрхэн өөр мэдээлэл хардагийг үзнэ.",
      steps: [
        { title: "Хэрэглэгчийн үүрэг сонгох", text: "Хэрэглэгч түрээслэгч, эзэмшигч эсвэл админ үүргээр системд орно. Энэ сонголт нь эхний оролт.", tag: "ROLE INPUT" },
        { title: "Үүргийг таних", text: "Систем тухайн хэрэглэгчийн үүргийг шалгаад ямар үйлдэл, мэдээлэл харуулах ёстойг шийднэ.", tag: "ROLE-BASED LOGIC" },
        { title: "Холбогдох мэдээллийг авах", text: "Түрээсийн зар, хүсэлт, хэрэглэгчийн бүртгэл зэрэг өгөгдлийг үүргийн дагуу сонгон авна.", tag: "DATABASE QUERY" },
        { title: "Тохирсон дэлгэц харуулах", text: "Түрээслэгчид байр хайх, эзэмшигчид зар удирдах, админд бүртгэл хянах хэсэг харагдана. Доорх демод үүрэг солиод үзээрэй.", tag: "ROLE-SPECIFIC VIEW" }
      ]
    },
    course: {
      name: "CourseFlow",
      type: "03 / SYSTEM DESIGN",
      symbol: "⌘",
      summary: "Оюутан хичээл сонгох үйл явцын шаардлага, шалгалт, төлөвийн өөрчлөлтийг системийн зураглал шиг алхамчилж харна.",
      steps: [
        { title: "Хичээл сонгох хүсэлт", text: "Оюутан системд нэвтэрч, сонгох хичээлээ тэмдэглэнэ. Энэ нь загварчлалын эхлэл.", tag: "STUDENT INPUT" },
        { title: "Нөхцөлүүдийг шалгах", text: "Систем кредитийн хязгаар, сонголтын хугацаа болон шаардлагатай бусад нөхцөлийг шалгах логиктой.", tag: "VALIDATION FLOW" },
        { title: "Сонголтын төлөв хадгалах", text: "Зөвшөөрөгдсөн сонголт холбогдох өгөгдөл, төлөвтэйгээ холбогдож бүртгэгдэнэ. Үүнийг UML диаграммаар дүрслэж болно.", tag: "STATE / UML" },
        { title: "Баталгаажсан үр дүн", text: "Оюутанд сонголтын төлөв, үр дүнг харуулна. Доорх демо нь үйл явцын гурван төлөвийг энгийнээр дүрсэлнэ.", tag: "CONFIRMATION VIEW" }
      ]
    },
    study: {
      name: "StudyMate",
      type: "04 / FULL-STACK",
      symbol: "✦",
      summary: "Оюутны хуваарь, ажил, тэмдэглэл, давтлагыг нэг дор төлөвлөдөг, бодитоор ажиллаж буй вэб апп. Хичээлийн төслөөр хийсэн хамгийн том системээ дотроос нь харуулъя.",
      links: [
        { label: "Сайт үзэх ↗", href: "https://study-mate-ismd.vercel.app" },
        { label: "GitHub ↗", href: "https://github.com/b22fa1278/StudyMate" }
      ],
      steps: [
        { title: "Нэвтрээд ажил нэмэх", text: "Хэрэглэгч Supabase Auth-аар нэвтэрч, хичээл, хийх ажил, тэмдэглэлээ оруулна. Гарчиг хоосон бол форм хадгалахгүй.", tag: "AUTH + FORM" },
        { title: "Хэн юуг харж болох вэ", text: "Middleware нэвтрээгүй хүнийг login руу буцаана. Өгөгдлийн санд RLS бодлого user_id = auth.uid() байвал л мөрийг харуулна.", tag: "MIDDLEWARE · RLS" },
        { title: "18 хүснэгт, нэг схем", text: "Хичээл → ажил нь 1:N, хэрэглэгч ↔ бүлэг нь group_members хүснэгтээр N:M. Төлбөр, давтлагын карт ч тусдаа хүснэгттэй.", tag: "POSTGRES · ERD" },
        { title: "Давтлага ба ачааллын зураг", text: "Leitner аргаар карт бүр 1–5 хайрцагт шилжиж, мэдсэн тусмаа хожуу давтагдана. Доорх картыг эргүүлж туршаарай.", tag: "LEITNER · HEATMAP" }
      ]
    }
  };

  const flashCards = [
    { q: "RLS гэж юу вэ?", a: "Мөр бүрийн хамгаалалт: зөвхөн user_id = auth.uid() мөрийг харуулна." },
    { q: "1:N холбооны жишээ?", a: "Нэг хичээлд олон хийх ажил (courses → tasks)." },
    { q: "Middleware юу хийдэг вэ?", a: "Хүсэлт бүрийн өмнө нэвтэрсэн эсэхийг шалгаж, үгүй бол /login руу шилжүүлнэ." }
  ];
  const leitnerDays = [1, 2, 4, 8, 16];

  const roles = {
    tenant: { title: "Байр хайж, хүсэлт илгээх", text: "Түрээслэгч нээлттэй заруудаас байр сонгож, хүсэлт гаргана." },
    owner: { title: "Зар болон хүсэлт удирдах", text: "Эзэмшигч өөрийн байрны мэдээлэл, ирсэн хүсэлтүүдийг харна." },
    admin: { title: "Системийн бүртгэл хянах", text: "Админ хэрэглэгч, зар болон төлөвийн мэдээллийг нэгдсэн байдлаар хянана." }
  };

  const courseStates = [
    { title: "Оюутныг таних", text: "Хэрэглэгч системд нэвтэрнэ. Хичээл сонгох эрхийг шалгана." },
    { title: "Хичээл сонгох", text: "Оюутан санал болгосон хичээлээс сонгон тэмдэглэнэ." },
    { title: "Сонголт батлах", text: "Сонголтын үр дүнг харуулж, дараагийн төлөвт шилжинэ." }
  ];

  const stageNames = ["INPUT", "LOGIC", "DATA", "OUTPUT"];
  const number = (n) => String(n).padStart(2, "0");
  const immersive = $("#immersive");
  const viewport = $("#worldViewport");
  const camera = $("#worldCamera");
  const motionReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    open: false,
    project: null,
    stage: 0,
    yaw: 0,
    pitch: -5,
    zoom: 0,
    dragging: null,
    traveling: false,
    cartCount: 0,
    cartTotal: 0,
    rentalRole: "tenant",
    courseStep: 0,
    flashIndex: 0,
    flashBox: 1,
    flashFlipped: false
  };
  let travelStartTimer = null;
  let travelEndTimer = null;

  function clamp(value, low, high) {
    return Math.min(high, Math.max(low, value));
  }

  function updateCamera() {
    camera.style.setProperty("--yaw", state.yaw.toFixed(1) + "deg");
    camera.style.setProperty("--pitch", state.pitch.toFixed(1) + "deg");
    camera.style.setProperty("--zoom", state.zoom.toFixed(1) + "px");
    $("#cameraCoordinates").textContent =
      "YAW " + Math.round(state.yaw) + "° / ZOOM " + Math.round(100 + state.zoom / 6) + "%";
  }

  function resetCamera() {
    state.yaw = 0;
    state.pitch = -5;
    state.zoom = 0;
    updateCamera();
  }

  function changeCamera(yaw, pitch, zoom) {
    state.yaw = clamp(state.yaw + yaw, -65, 65);
    state.pitch = clamp(state.pitch + pitch, -27, 24);
    state.zoom = clamp(state.zoom + zoom, -240, 240);
    updateCamera();
  }

  function cancelTravel() {
    clearTimeout(travelStartTimer);
    clearTimeout(travelEndTimer);
    state.traveling = false;
    immersive.classList.remove("is-traveling");
  }

  function performTravel(changeScene) {
    if (state.traveling) return;
    cancelTravel();
    state.traveling = true;
    immersive.classList.add("is-traveling");
    const changeDelay = motionReduced ? 0 : 340;
    const endDelay = motionReduced ? 20 : 820;
    travelStartTimer = setTimeout(() => {
      changeScene();
      resetCamera();
    }, changeDelay);
    travelEndTimer = setTimeout(() => {
      state.traveling = false;
      immersive.classList.remove("is-traveling");
    }, endDelay);
  }

  function showHub() {
    state.project = null;
    state.stage = 0;
    immersive.classList.remove("project-mode");
    $("#hubPortals").hidden = false;
    $("#hubCore").hidden = false;
    $("#hubInfo").hidden = false;
    $("#projectRoom").hidden = true;
    $("#worldDetail").hidden = true;
    $("#worldBreadcrumb").textContent = "WORLD 01 / SYSTEM HUB";
  }

  function renderStage() {
    const project = projects[state.project];
    if (!project) return;
    const step = project.steps[state.stage];

    $("#detailProjectTitle").textContent = project.name;
    $("#detailProjectType").textContent = project.type;
    $("#detailProjectSummary").textContent = project.summary;
    const links = $("#detailLinks");
    links.replaceChildren();
    (project.links || []).forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.label;
      links.append(a);
    });
    links.hidden = !project.links;
    $("#detailSymbol").textContent = project.symbol;
    $("#roomSymbol").textContent = project.symbol;
    $("#roomCoreLabel").textContent = project.name.toUpperCase();
    $("#worldBreadcrumb").textContent = "WORLD 02 / " + project.name.toUpperCase();

    $("#detailProgress").textContent = number(state.stage + 1) + " / 04";
    $("#stageKicker").textContent = number(state.stage + 1) + " / " + stageNames[state.stage];
    $("#stageTitle").textContent = step.title;
    $("#stageDescription").textContent = step.text;
    $("#stageTag").textContent = step.tag;
    const nextIndex = (state.stage + 1) % 4;
    $("#nextStepLabel").textContent = number(nextIndex + 1) + " / " + stageNames[nextIndex];
    $("#nextStage").firstChild.textContent = state.stage === 3 ? "Эхний зангилаанд очих " : "Дараагийн зангилаа ";

    $$("[data-stage-select]").forEach((el) => {
      el.setAttribute("aria-pressed", String(Number(el.dataset.stageSelect) === state.stage));
    });
    $$("[data-stage-gate]").forEach((el) => {
      const active = Number(el.dataset.stageGate) === state.stage;
      el.classList.toggle("active", active);
      el.setAttribute("aria-pressed", String(active));
    });
    $$("[data-demo]").forEach((el) => {
      el.hidden = el.dataset.demo !== state.project;
    });
    renderDemos();
  }

  function enterProject(id) {
    if (!projects[id]) return;
    if (!state.open) {
      openWorld();
    }
    if (state.traveling) return;
    performTravel(() => {
      state.project = id;
      state.stage = 0;
      immersive.classList.add("project-mode");
      $("#hubPortals").hidden = true;
      $("#hubCore").hidden = true;
      $("#hubInfo").hidden = true;
      $("#projectRoom").hidden = false;
      $("#worldDetail").hidden = false;
      $("#worldDetail").scrollTop = 0;
      renderStage();
    });
  }

  function returnHub() {
    if (!state.project || state.traveling) return;
    performTravel(showHub);
  }

  function setStage(index) {
    if (!state.project || index < 0 || index >= 4) return;
    state.stage = index;
    renderStage();
  }

  function openWorld() {
    if (state.open) return;
    state.open = true;
    immersive.hidden = false;
    document.body.classList.add("world-open");
    showHub();
    resetCamera();
    requestAnimationFrame(() => viewport.focus({ preventScroll: true }));
  }

  function closeWorld() {
    if (!state.open) return;
    cancelTravel();
    state.open = false;
    immersive.hidden = true;
    document.body.classList.remove("world-open");
    state.dragging = null;
    viewport.classList.remove("dragging");
    const launcher = $("[data-enter-world]");
    if (launcher) launcher.focus({ preventScroll: true });
  }

  function renderDemos() {
    $("#demoCartCount").textContent = String(state.cartCount);
    $("#demoCartTotal").textContent = state.cartTotal.toLocaleString("en-US") + "₮";

    const role = roles[state.rentalRole];
    $("#demoRoleTitle").textContent = role.title;
    $("#demoRoleText").textContent = role.text;
    $$("[data-demo-role]").forEach((el) => {
      el.setAttribute("aria-pressed", String(el.dataset.demoRole === state.rentalRole));
    });

    const card = flashCards[state.flashIndex];
    $("#flashQuestion").textContent = card.q;
    $("#flashAnswer").textContent = card.a;
    $("#flashCard").classList.toggle("is-flipped", state.flashFlipped);
    $("#flashCard").setAttribute("aria-pressed", String(state.flashFlipped));
    $$(".flash-boxes i").forEach((el, i) => el.classList.toggle("on", i < state.flashBox));
    const days = leitnerDays[state.flashBox - 1];
    $("#flashStatus").textContent = "Хайрцаг " + state.flashBox + " / 5 · дараагийн давталт " + days + " өдрийн дараа";

    const course = courseStates[state.courseStep];
    $("#demoCourseTitle").textContent = course.title;
    $("#demoCourseText").textContent = course.text;
    $$("[data-demo-course]").forEach((el) => {
      el.setAttribute("aria-pressed", String(Number(el.dataset.demoCourse) === state.courseStep));
    });
  }

  $$("[data-enter-world]").forEach((el) => el.addEventListener("click", openWorld));
  $$("[data-enter-project]").forEach((el) => {
    el.addEventListener("click", () => enterProject(el.dataset.enterProject));
  });
  $$("[data-portal], [data-quick-portal]").forEach((el) => {
    el.addEventListener("click", () => enterProject(el.dataset.portal || el.dataset.quickPortal));
  });
  $$("[data-stage-gate], [data-stage-select]").forEach((el) => {
    el.addEventListener("click", () => {
      setStage(Number(el.dataset.stageGate ?? el.dataset.stageSelect));
    });
  });

  $("#exitWorld").addEventListener("click", closeWorld);
  $("#backToHub").addEventListener("click", returnHub);
  $("#nextStage").addEventListener("click", () => setStage((state.stage + 1) % 4));
  $("#resetCamera").addEventListener("click", resetCamera);
  $("#turnCameraLeft").addEventListener("click", () => changeCamera(-13, 0, 0));
  $("#turnCameraRight").addEventListener("click", () => changeCamera(13, 0, 0));
  $("#moveCameraForward").addEventListener("click", () => changeCamera(0, 0, 45));
  $("#moveCameraBack").addEventListener("click", () => changeCamera(0, 0, -45));

  $$("[data-cart-add]").forEach((el) => {
    el.addEventListener("click", () => {
      state.cartCount += 1;
      state.cartTotal += Number(el.dataset.cartAdd);
      setStage(3);
    });
  });
  $("#resetDemoCart").addEventListener("click", () => {
    state.cartCount = 0;
    state.cartTotal = 0;
    renderDemos();
  });
  $$("[data-demo-role]").forEach((el) => {
    el.addEventListener("click", () => {
      state.rentalRole = el.dataset.demoRole;
      setStage(3);
    });
  });
  $$("[data-demo-course]").forEach((el) => {
    el.addEventListener("click", () => {
      state.courseStep = Number(el.dataset.demoCourse);
      setStage(state.courseStep === 0 ? 0 : (state.courseStep === 1 ? 1 : 3));
    });
  });

  $("#flashCard").addEventListener("click", () => {
    state.flashFlipped = !state.flashFlipped;
    renderDemos();
  });
  $$("[data-flash]").forEach((el) => {
    el.addEventListener("click", () => {
      state.flashBox = el.dataset.flash === "hit" ? Math.min(5, state.flashBox + 1) : 1;
      state.flashIndex = (state.flashIndex + 1) % flashCards.length;
      state.flashFlipped = false;
      setStage(3);
    });
  });

  viewport.addEventListener("pointerdown", (event) => {
    if (!state.open || state.traveling || event.target.closest("button")) return;
    if (event.button !== undefined && event.button !== 0) return;
    state.dragging = { x: event.clientX, y: event.clientY, yaw: state.yaw, pitch: state.pitch };
    viewport.classList.add("dragging");
    try { viewport.setPointerCapture(event.pointerId); } catch (error) { /* capture is optional */ }
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!state.dragging) return;
    state.yaw = clamp(state.dragging.yaw + (event.clientX - state.dragging.x) * .15, -65, 65);
    state.pitch = clamp(state.dragging.pitch - (event.clientY - state.dragging.y) * .11, -27, 24);
    updateCamera();
  });
  const endDrag = () => {
    state.dragging = null;
    viewport.classList.remove("dragging");
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("lostpointercapture", endDrag);
  viewport.addEventListener("wheel", (event) => {
    if (!state.open) return;
    event.preventDefault();
    changeCamera(0, 0, -event.deltaY * .25);
  }, { passive: false });

  document.addEventListener("keydown", (event) => {
    if (!state.open) return;
    if (event.target.closest && event.target.closest("input, textarea")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeWorld();
      return;
    }
    if (event.target.closest("button") && (event.key === "Enter" || event.key === " ")) return;
    const key = event.key.toLowerCase();
    if (key === "a" || key === "arrowleft") changeCamera(-10, 0, 0);
    else if (key === "d" || key === "arrowright") changeCamera(10, 0, 0);
    else if (key === "w" || key === "arrowup") changeCamera(0, 0, 35);
    else if (key === "s" || key === "arrowdown") changeCamera(0, 0, -35);
    else if (!state.project && ["1", "2", "3", "4"].includes(key)) enterProject(["shop", "rental", "course", "study"][Number(key) - 1]);
    else if (state.project && ["1", "2", "3", "4"].includes(key)) setStage(Number(key) - 1);
    else return;
    event.preventDefault();
  });

  $("#copyEmail").addEventListener("click", async () => {
    const feedback = $("#copyFeedback");
    try {
      await navigator.clipboard.writeText("boldtsewelmaa2@gmail.com");
      feedback.textContent = "И-мэйл хаягийг хууллаа.";
    } catch (error) {
      feedback.textContent = "Хуулах боломжгүй байна. Дээрх хаягийг сонгож хуулна уу.";
    }
  });

  renderDemos();
  resetCamera();

  // Нууц консол (console.js) эндээс порталыг нээнэ.
  window.systemExplorer = { enter: enterProject, open: openWorld };
})();
