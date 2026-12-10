// Copies the files in the includes folder into each page
async function include(file, placeholderId) {
  const placeholder = document.getElementById(placeholderId);
  if (!placeholder) return; // this page does not use that part

  const response = await fetch("includes/" + file);
  if (!response.ok) {
    console.error("Could not load includes/" + file);
    return;
  }
  placeholder.innerHTML = await response.text();
}

async function loadPage() {
  // Fonts go inside <head>
  const header = await fetch("includes/header.html");
  document.head.insertAdjacentHTML("beforeend", await header.text());

  await include("menu.html", "site-menu");
  await include("slider.html", "site-slider");
  await include("hero.html", "site-hero");
  await include("footer.html", "site-footer");

  // Highlight the menu link of the current page
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const name = link.getAttribute("href");
    if (name === page || name === page + ".html") {
      link.classList.add("active");
    }
  });

  // Fill in the inner page hero
  const hero = document.getElementById("site-hero");
  if (hero) {
    document.getElementById("heroTitle").textContent = hero.dataset.title;
    document.getElementById("heroText").textContent = hero.dataset.text;
  }

  // Start the slider (it was added after the page loaded)
  const slider = document.getElementById("homeSlider");
  if (slider) {
    new bootstrap.Carousel(slider, { ride: "carousel" }).cycle();
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

loadPage();
