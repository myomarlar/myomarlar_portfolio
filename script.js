/** @format */

// Project Data matching README specifications
const defaultProjects = [
  {
    id: 1,
    num: "01",
    emoji: "💍",
    title: "Lwin & Myo Wedding Website",
    description:
      "A personalised wedding website for Lwin Moe Htun & Myo MarLar Kyaw, featuring elegant design and interactive wedding sections.",
    tech: ["Next.js", "React.js", "TypeScript"],
    category: "react",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-rose-500 via-pink-600 to-indigo-600",
  },
  {
    id: 2,
    num: "02",
    emoji: "💒",
    title: "Wedding Website",
    description:
      "A modern and elegant wedding website project featuring responsive design, wedding information and photo galleries.",
    tech: ["Next.js", "React.js"],
    category: "react",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-fuchsia-500 via-purple-600 to-indigo-600",
  },
  {
    id: 3,
    num: "03",
    emoji: "☕",
    title: "Coffee Shop Website",
    description:
      "A collaborative website development project featuring a modern coffee shop design.",
    tech: ["HTML", "CSS", "JavaScript", "Collaborative"],
    category: "web",
    linkType: "GitHub Repository",
    url: "https://github.com/myomarlar",
    gradient: "from-amber-600 via-orange-700 to-stone-800",
  },
  {
    id: 4,
    num: "04",
    emoji: "📊",
    title: "Dashboard Theme",
    description: "A modern dashboard interface project.",
    tech: ["React.js", "UI/UX", "Responsive"],
    category: "react",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-indigo-500 via-blue-600 to-cyan-600",
  },
  {
    id: 5,
    num: "05",
    emoji: "🏢",
    title: "Business Directory",
    description: "A business directory website project.",
    tech: ["Frontend", "Search & Filter UI"],
    category: "web",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-emerald-500 via-teal-600 to-cyan-700",
  },
  {
    id: 6,
    num: "06",
    emoji: "💻",
    title: "Geeks Project",
    description: "A frontend website project.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "web",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-violet-600 via-indigo-600 to-slate-800",
  },
  {
    id: 7,
    num: "07",
    emoji: "☕",
    title: "CoffeeStyle",
    description: "A coffee-themed website project.",
    tech: ["Modern CSS", "Responsive Layout"],
    category: "web",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-yellow-600 via-amber-700 to-neutral-800",
  },
  {
    id: 8,
    num: "08",
    emoji: "🌐",
    title: "Grandium",
    description: "A website design and development project.",
    tech: ["UI Design", "Frontend Development"],
    category: "web",
    linkType: "Live Demo",
    url: "https://github.com/myomarlar",
    gradient: "from-sky-500 via-indigo-600 to-purple-700",
  },
];

// Load saved URLs from localStorage if customized
let projects = defaultProjects.map((p) => {
  const savedUrl = localStorage.getItem(`myo_project_url_${p.id}`);
  return savedUrl ? { ...p, url: savedUrl } : p;
});

// Current Goals Data
const goalsData = [
  { id: 1, text: "Build advanced React.js applications.", done: true },
  { id: 2, text: "Improve Next.js and TypeScript skills.", done: true },
  {
    id: 3,
    text: "Develop reusable and maintainable components.",
    done: false,
  },
  { id: 4, text: "Build a strong professional portfolio.", done: true },
  {
    id: 5,
    text: "Grow as a professional Frontend Developer.",
    done: false,
  },
];

// Utility: Show Toast Message
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  toastMsg.textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("flex");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("flex");
  }, 3200);
}

// Utility: Safe Clipboard Copy
function copyTextToClipboard(text, successMsg) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch (err) {
    showToast("Unable to copy automatically.");
  }
  document.body.removeChild(tempInput);
}

// Render Featured Projects
let activeFilter = "all";
let activeModalProjectId = null;

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  grid.innerHTML = filtered
    .map(
      (project) => `
        <article class="group flex flex-col rounded-2xl bg-white/85 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <!-- Gradient Visual Banner -->
          <div class="h-32 bg-gradient-to-br ${project.gradient} p-5 flex flex-col justify-between relative overflow-hidden">
            <div class="flex items-center justify-between z-10">
              <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-black/30 text-white backdrop-blur-sm">
                ${project.num}
              </span>
              <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-white/20 text-white backdrop-blur-sm">
                ${project.linkType}
              </span>
            </div>
            <div class="text-3xl z-10 drop-shadow">${project.emoji}</div>
            <div class="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/10 blur-xl"></div>
          </div>

          <!-- Card Content -->
          <div class="p-6 flex-1 flex flex-col justify-between space-y-5">
            <div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                ${project.emoji} ${project.num}. ${project.title}
              </h3>
              <p class="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                ${project.description}
              </p>
            </div>

            <div class="space-y-4">
              <!-- Tech Badges -->
              <div class="flex flex-wrap gap-1.5">
                ${project.tech
                  .map(
                    (t) => `
                  <span class="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80">
                    ${t}
                  </span>
                `,
                  )
                  .join("")}
              </div>

              <!-- Action Row -->
              <div class="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2">
                <button onclick="openProjectModal(${project.id})" class="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 transition-colors">
                  Quick Preview
                </button>
                <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                  <span>🔗 ${project.linkType}</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      `,
    )
    .join("");
}

// Open Modal
window.openProjectModal = function (id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;
  activeModalProjectId = id;

  const modal = document.getElementById("project-modal");
  const banner = document.getElementById("modal-banner");
  banner.className = `h-36 p-6 flex flex-col justify-between text-white relative bg-gradient-to-br ${project.gradient}`;

  document.getElementById("modal-number").textContent = project.num;
  document.getElementById("modal-emoji").textContent = project.emoji;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-desc").textContent = project.description;
  document.getElementById("modal-link-label").textContent = project.linkType;
  document.getElementById("modal-url-input").value = project.url;

  const extLink = document.getElementById("modal-external-link");
  extLink.href = project.url;
  extLink.textContent = `Open ${project.linkType} ↗`;

  document.getElementById("modal-tags").innerHTML = project.tech
    .map(
      (t) => `
        <span class="px-3 py-1 rounded-lg text-xs font-mono bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
          ${t}
        </span>
      `,
    )
    .join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  activeModalProjectId = null;
}

// Render Interactive Goals
function renderGoals() {
  const list = document.getElementById("goals-list");
  list.innerHTML = goalsData
    .map(
      (g) => `
        <button onclick="toggleGoal(${g.id})" class="w-full flex items-center gap-3.5 p-3.5 rounded-xl text-left border transition-all ${
          g.done
            ? "bg-indigo-500/10 border-indigo-500/30 text-slate-900 dark:text-white"
            : "bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/40"
        }">
          <span class="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold ${
            g.done
              ? "bg-indigo-600 text-white"
              : "border border-slate-400 dark:border-slate-600 text-transparent"
          }">✓</span>
          <span class="text-sm font-medium">${g.text}</span>
        </button>
      `,
    )
    .join("");
}

window.toggleGoal = function (id) {
  const target = goalsData.find((g) => g.id === id);
  if (target) {
    target.done = !target.done;
    renderGoals();
  }
};

// Render GitHub Contribution Grid Aesthetic
function renderContributionGrid() {
  const container = document.getElementById("contribution-grid");
  const levels = [
    "bg-slate-800",
    "bg-emerald-950",
    "bg-emerald-800",
    "bg-emerald-600",
    "bg-emerald-400",
  ];
  let cells = "";
  for (let i = 0; i < 64; i++) {
    const level = levels[(i * 7 + (i % 5)) % levels.length];
    cells += `<span class="aspect-square rounded-sm ${level} transition-transform hover:scale-125"></span>`;
  }
  container.innerHTML = cells;
}

// Initialize DOM Events
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("current-year").textContent =
    new Date().getFullYear();
  renderProjects();
  renderGoals();
  renderContributionGrid();

  // Theme Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  themeToggleBtn.addEventListener("click", () => {
    const html = document.documentElement;
    html.classList.toggle("dark");
    const isDark = html.classList.contains("dark");
    showToast(isDark ? "Switched to Dark Mode" : "Switched to Light Mode");
  });

  // Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });

  // Hero Terminal Tabs
  document.querySelectorAll(".code-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-code-tab");
      document.querySelectorAll(".code-tab-btn").forEach((b) => {
        b.classList.remove(
          "bg-slate-800",
          "text-cyan-300",
          "border-t",
          "border-x",
          "border-slate-700",
        );
        b.classList.add("text-slate-400");
      });
      btn.classList.add(
        "bg-slate-800",
        "text-cyan-300",
        "border-t",
        "border-x",
        "border-slate-700",
      );
      btn.classList.remove("text-slate-400");

      document
        .getElementById("code-tab-profile")
        .classList.toggle("hidden", tab !== "profile");
      document
        .getElementById("code-tab-status")
        .classList.toggle("hidden", tab !== "status");
    });
  });

  // Copy Profile Snippet
  document.getElementById("copy-profile-json").addEventListener("click", () => {
    copyTextToClipboard(
      `Myo MarLar — Frontend Developer (React.js & Next.js) | github.com/myomarlar`,
      "Developer summary copied to clipboard!",
    );
  });

  // Filter Buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter");
      document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("bg-indigo-600", "text-white", "shadow-sm");
        b.classList.add("text-slate-600", "dark:text-slate-300");
      });
      btn.classList.add("bg-indigo-600", "text-white", "shadow-sm");
      btn.classList.remove("text-slate-600", "dark:text-slate-300");
      renderProjects();
    });
  });

  // Modal Close & Save URL
  document
    .getElementById("close-modal-btn")
    .addEventListener("click", closeProjectModal);
  document
    .getElementById("close-modal-footer")
    .addEventListener("click", closeProjectModal);
  document.getElementById("project-modal").addEventListener("click", (e) => {
    if (e.target.id === "project-modal") closeProjectModal();
  });

  document.getElementById("save-url-btn").addEventListener("click", () => {
    if (!activeModalProjectId) return;
    const newUrl = document.getElementById("modal-url-input").value.trim();
    if (!newUrl) return;
    projects = projects.map((p) =>
      p.id === activeModalProjectId ? { ...p, url: newUrl } : p,
    );
    localStorage.setItem(`myo_project_url_${activeModalProjectId}`, newUrl);
    document.getElementById("modal-external-link").href = newUrl;
    renderProjects();
    showToast("Project URL updated!");
  });

  // Copy Email
  document.getElementById("copy-email-btn").addEventListener("click", () => {
    copyTextToClipboard(
      "myomarlarsolutions@gmail.com",
      "myomarlarsolutions@gmail.com copied to clipboard!",
    );
  });

  // Optional Formspree Setup Toggle & Persistence
  const targetEmail = "myomarlarsolutions@gmail.com";
  let savedFormspreeId = localStorage.getItem("myo_formspree_id") || "";
  const formspreeInput = document.getElementById("formspree-id-input");
  const submitBtn = document.getElementById("submit-contact-btn");

  function updateSubmitButtonLabel() {
    if (savedFormspreeId) {
      submitBtn.textContent = "Send Direct Message 🚀";
    } else {
      submitBtn.textContent = "Send via Email App 🚀";
    }
  }

  if (savedFormspreeId) {
    formspreeInput.value = savedFormspreeId;
  }
  updateSubmitButtonLabel();

  document
    .getElementById("toggle-formspree-setup")
    .addEventListener("click", () => {
      document.getElementById("formspree-setup-box").classList.toggle("hidden");
    });

  document
    .getElementById("save-formspree-btn")
    .addEventListener("click", () => {
      const rawVal = formspreeInput.value.trim();
      const cleanedId = rawVal
        .replace(/^https?:\/\/formspree\.io\/f\//i, "")
        .replace(/\//g, "");
      savedFormspreeId = cleanedId;
      if (cleanedId) {
        localStorage.setItem("myo_formspree_id", cleanedId);
        formspreeInput.value = cleanedId;
        showToast("Formspree ID saved! Messages will submit directly in-page.");
      } else {
        localStorage.removeItem("myo_formspree_id");
        showToast("Formspree ID cleared. Using direct email delivery.");
      }
      updateSubmitButtonLabel();
    });

  // Helper to build formatted email subject & body
  function buildEmailPayload() {
    const name = document.getElementById("sender-name").value.trim();
    const email = document.getElementById("sender-email").value.trim();
    const message = document.getElementById("sender-message").value.trim();
    const subject = `Portfolio Inquiry from ${name}`;
    const body = `Hi Myo MarLar,\n\n${message}\n\n---\nFrom: ${name}\nReply-To: ${email}`;
    return { name, email, message, subject, body };
  }

  // Send via Gmail Web Button
  document
    .getElementById("send-gmail-web-btn")
    .addEventListener("click", () => {
      const form = document.getElementById("contact-form");
      if (!form.reportValidity()) return;
      const { subject, body } = buildEmailPayload();
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      showToast(
        "Opening Gmail Web addressed to myomarlarsolutions@gmail.com 🚀",
      );
    });

  // Contact Form Submission (Formspree silent POST if configured, otherwise pre-filled mailto:)
  document
    .getElementById("contact-form")
    .addEventListener("submit", async (e) => {
      e.preventDefault();
      const { name, email, message, subject, body } = buildEmailPayload();

      if (savedFormspreeId) {
        const originalLabel = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
        try {
          const response = await fetch(
            `https://formspree.io/f/${encodeURIComponent(savedFormspreeId)}`,
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                name,
                email,
                message,
                _replyto: email,
                _subject: subject,
              }),
            },
          );
          if (response.ok) {
            showToast(
              `Thanks ${name}! Your message was delivered to myomarlarsolutions@gmail.com 🚀`,
            );
            e.target.reset();
          } else {
            showToast("Formspree error — opening your email app instead.");
            window.location.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
          }
        } catch (err) {
          showToast("Network issue — opening your email app instead.");
          window.location.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      } else {
        window.location.href = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showToast(`Opening email app to send to ${targetEmail} 🚀`);
      }
    });
});
