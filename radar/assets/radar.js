(function () {
  const body = document.body;
  const menuBtn = document.getElementById("menu-toggle");
  const backdrop = document.getElementById("drawer-backdrop");
  const searchInput = document.getElementById("sidebar-search");
  const items = Array.from(document.querySelectorAll(".report-link"));
  const emptyMsg = document.getElementById("empty-filter");
  const jumpSelect = document.getElementById("jump-section");

  function closeDrawer() { body.classList.remove("drawer-open"); }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      body.classList.toggle("drawer-open");
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const q = searchInput.value.trim().toLowerCase();
      let visible = 0;
      items.forEach(function (el) {
        const hay = (el.getAttribute("data-search") || "").toLowerCase();
        const show = !q || hay.indexOf(q) !== -1;
        el.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (emptyMsg) emptyMsg.style.display = visible === 0 ? "block" : "none";
    });
  }

  if (jumpSelect) {
    jumpSelect.addEventListener("change", function () {
      const targetId = jumpSelect.value;
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      jumpSelect.selectedIndex = 0;
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const pre = btn.closest(".code-block")?.querySelector("pre code");
      if (!pre) return;
      navigator.clipboard.writeText(pre.textContent || "").then(function () {
        const prev = btn.textContent;
        btn.textContent = "Copiado!";
        setTimeout(function () { btn.textContent = prev; }, 1400);
      });
    });
  });
})();
