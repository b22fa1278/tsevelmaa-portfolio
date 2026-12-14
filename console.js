// Нууц системийн консол: ` (backtick) товч эсвэл footer дахь ›_ товчоор нээгдэнэ.
// Хэрэглэгчийн бичсэн бүх зүйлийг textContent-оор харуулдаг тул HTML код ажиллахгүй.
(() => {
  "use strict";

  const EMAIL = "boldtsewelmaa2@gmail.com";
  const GITHUB = "https://github.com/b22fa1278";
  const PROJECTS = {
    shop: "Shop.mn — сагсны логик (JavaScript)",
    rental: "RentalSystem — үүрэгт суурилсан эрх (C#, SQL Server)",
    course: "CourseFlow — хичээл сонголтын UML загвар",
    study: "StudyMate — Next.js + Supabase full-stack апп"
  };

  const panel = document.getElementById("sysConsole");
  const log = document.getElementById("consoleLog");
  const form = document.getElementById("consoleForm");
  const input = document.getElementById("consoleInput");
  const history = [];
  let historyIndex = 0;
  let lastFocus = null;

  function print(text, kind) {
    const line = document.createElement("p");
    if (kind) line.className = kind;
    line.textContent = text;
    log.append(line);
    log.scrollTop = log.scrollHeight;
  }

  const commands = {
    help() {
      print("Боломжтой командууд:");
      [
        ["whoami", "би хэн бэ"],
        ["ls", "бүтээлүүдийн жагсаалт"],
        ["open <нэр>", "3D ертөнцөд тэр систем рүү шууд орох (жишээ: open study)"],
        ["skills", "ур чадвар"],
        ["contact", "холбоо барих"],
        ["github", "GitHub профайлыг шинэ цонхонд нээх"],
        ["date", "өнөөдрийн огноо"],
        ["clear", "дэлгэц цэвэрлэх"],
        ["exit", "консолоос гарах"]
      ].forEach(([cmd, text]) => print("  " + cmd.padEnd(12, " ") + text, "muted"));
      print("…бас нэг нууц команд бий. Олоод үзээрэй.", "hint");
    },
    whoami() {
      print("Цэвэлмаа — Мэдээллийн системийн менежментийн оюутан, СЭЗИС.");
      print("Системийг дотроос нь задалж, логикийг нь ойлгох дуртай.", "muted");
    },
    ls() {
      Object.entries(PROJECTS).forEach(([id, text]) => print("  " + id.padEnd(8, " ") + text));
      print("Жишээ: open shop", "hint");
    },
    open(arg) {
      const id = (arg || "").toLowerCase();
      if (!PROJECTS[id]) {
        print("Ийм систем алга. ls гэж бичээд нэрийг нь хараарай.", "error");
        return;
      }
      print("Портал нээж байна → " + id + " …", "ok");
      setTimeout(() => {
        close();
        if (window.systemExplorer) window.systemExplorer.enter(id);
      }, 350);
    },
    skills() {
      print("  Вэб      HTML, CSS, JavaScript, React, Next.js, TypeScript");
      print("  Өгөгдөл  SQL Server, PostgreSQL (Supabase), RLS");
      print("  Програм  C# WinForms");
      print("  Загвар   UML: Use Case, Activity, Sequence, State");
    },
    contact() {
      print("  И-мэйл  " + EMAIL);
      print("  GitHub  " + GITHUB);
    },
    github() {
      print("GitHub нээж байна…", "ok");
      window.open(GITHUB, "_blank", "noopener");
    },
    date() {
      const d = new Date();
      print(d.getFullYear() + " оны " + (d.getMonth() + 1) + "-р сарын " + d.getDate() + ", " +
        String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"));
    },
    clear() {
      log.replaceChildren();
    },
    exit() {
      close();
    },
    sudo(arg) {
      if ((arg || "").toLowerCase().startsWith("hire")) {
        print("[sudo] Цэвэлмаад ажлын санал илгээх хүсэлт… ✓ зөвшөөрөгдлөө", "ok");
        print("Дараагийн алхам: " + EMAIL + " хаягаар бичээрэй.", "muted");
      } else {
        print("Энд бүх хүн админ биш 🙂  (санаа: sudo hire)", "error");
      }
    }
  };

  function run(raw) {
    const text = raw.trim();
    if (!text) return;
    print("› " + text, "cmd");
    history.push(text);
    historyIndex = history.length;
    const [name, ...rest] = text.split(/\s+/);
    const fn = commands[name.toLowerCase()];
    if (fn) fn(rest.join(" "));
    else print("«" + name + "» гэсэн команд олдсонгүй. help гэж бичнэ үү.", "error");
  }

  function open() {
    if (!panel.hidden) return;
    lastFocus = document.activeElement;
    panel.hidden = false;
    if (!log.childElementCount) {
      print("TSEVELMAA-OS v2.0 · системийн консол", "ok");
      print("help гэж бичээд Enter дарна уу.", "muted");
    }
    requestAnimationFrame(() => input.focus());
  }

  function close() {
    if (panel.hidden) return;
    panel.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && history.length) {
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex];
      event.preventDefault();
    } else if (event.key === "ArrowDown" && history.length) {
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] || "";
      event.preventDefault();
    } else if (event.key === "Escape") {
      event.stopPropagation();
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    const typing = event.target.closest && event.target.closest("input, textarea");
    if ((event.key === "`" || event.key === "~") && !typing) {
      event.preventDefault();
      if (panel.hidden) open();
      else close();
    }
  }, true);

  document.querySelectorAll("[data-open-console]").forEach((el) => el.addEventListener("click", open));
  document.getElementById("consoleClose").addEventListener("click", close);
})();
