const root = document.documentElement;
const theme = document.querySelector("#theme");
function setTheme(value) {
  root.dataset.theme = value;
  theme.textContent = value === "dark" ? "☀" : "☾";
  theme.setAttribute(
    "aria-label",
    `Switch to ${value === "dark" ? "light" : "dark"} theme`,
  );
}
try {
  setTheme(
    localStorage.getItem("manisha-theme") === "light" ? "light" : "dark",
  );
} catch {
  setTheme("dark");
}
theme.addEventListener("click", () => {
  const value = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(value);
  try {
    localStorage.setItem("manisha-theme", value);
  } catch {}
});
const menu = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");
function closeMenu() {
  navigation.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Open menu");
  menu.textContent = "☰";
}
menu.addEventListener("click", () => {
  if (navigation.classList.contains("open")) return closeMenu();
  navigation.classList.add("open");
  menu.setAttribute("aria-expanded", "true");
  menu.setAttribute("aria-label", "Close menu");
  menu.textContent = "×";
});
navigation
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});
const profile = document.querySelector("#profile");
function showProfile() {
  if (profile.naturalWidth) {
    profile.hidden = false;
    document.querySelector(".portrait-fallback").hidden = true;
  }
}
profile.addEventListener("load", showProfile);
if (profile.complete) showProfile();
document
  .querySelector("#print")
  .addEventListener("click", () => window.print());
document.querySelector("#year").textContent = new Date().getFullYear();
if ("IntersectionObserver" in window) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("js-motion");
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveal.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
  }
  const sections = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting)
          navigation.querySelectorAll("a").forEach((a) => {
            const active = a.hash === "#" + entry.target.id;
            a.classList.toggle("active", active);
            if (active) a.setAttribute("aria-current", "location");
            else a.removeAttribute("aria-current");
          });
      }),
    { rootMargin: "-15% 0px -60% 0px" },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((el) => sections.observe(el));
}
document.querySelectorAll(".filter").forEach((button) =>
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    document.querySelectorAll(".project").forEach((card) => {
      card.hidden =
        button.dataset.filter !== "all" &&
        card.dataset.category !== button.dataset.filter;
      if (!card.hidden) card.classList.add("visible");
    });
  }),
);
const concepts = {
  student: {
    title: "Student Management System",
    description:
      "A proposed Java and SQL learning project focused on structured academic records.",
    features: [
      "Add, edit and search student records",
      "Organize course and academic information",
      "Practice relational database queries",
    ],
  },
  expense: {
    title: "Personal Expense Tracker",
    description:
      "A proposed browser-based project using HTML, CSS and JavaScript.",
    features: [
      "Record income and expenses",
      "Filter transactions by category",
      "Display monthly totals and save data locally",
    ],
  },
  library: {
    title: "Library Management System",
    description:
      "A proposed Python and SQL project for practicing database operations.",
    features: [
      "Search and organize book records",
      "Track book issues and returns",
      "Practice availability queries",
    ],
  },
};
const dialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach((button) =>
  button.addEventListener("click", () => {
    const item = concepts[button.dataset.project];
    document.querySelector("#dialog-title").textContent = item.title;
    document.querySelector("#dialog-description").textContent =
      item.description;
    document.querySelector("#dialog-features").replaceChildren(
      ...item.features.map((feature) => {
        const li = document.createElement("li");
        li.textContent = feature;
        return li;
      }),
    );
    dialog.showModal();
  }),
);
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
});
