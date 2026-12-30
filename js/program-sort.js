// Click "Program" or "Year" on /programs/ to sort; click again to reverse.
// Without JS the table is just A-Z.
(function () {
  const table = document.querySelector(".program-index");
  if (!table) return;
  const body = table.tBodies[0];
  const headers = table.querySelectorAll("th[data-sort]");

  headers.forEach(function (th) {
    const key = th.dataset.sort;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sort-button";
    button.textContent = th.textContent;
    th.replaceChildren(button);

    button.addEventListener("click", function () {
      const current = th.getAttribute("aria-sort");
      // Names start A-Z, years start newest first
      const ascending = current ? current === "descending" : key === "name";
      headers.forEach((h) => h.removeAttribute("aria-sort"));
      th.setAttribute("aria-sort", ascending ? "ascending" : "descending");

      const dir = ascending ? 1 : -1;
      const byName = (a, b) => a.dataset.name.localeCompare(b.dataset.name);
      Array.from(body.rows)
        .sort(function (a, b) {
          if (key === "name") return dir * byName(a, b);
          const ya = Number(a.dataset.year), yb = Number(b.dataset.year);
          if (!ya || !yb) return (!ya - !yb) || byName(a, b); // no year: always last
          return dir * (ya - yb) || byName(a, b);
        })
        .forEach((row) => body.appendChild(row));
    });
  });
})();
