async function fetchPartial(includePath) {
  const response = await fetch(includePath, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`No se pudo cargar: ${includePath}`);
  }

  return response.text();
}

function setActiveNavLink() {
  const currentPage = document.body.dataset.page;
  if (!currentPage) {
    return;
  }

  const navLinks = document.querySelectorAll(".js-nav-link");
  for (const link of navLinks) {
    const isCurrent = link.getAttribute("data-page") === currentPage;
    link.classList.toggle("active", isCurrent);
    if (isCurrent) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

async function includePartials() {
  const includeNodes = document.querySelectorAll("[data-include]");

  for (const node of includeNodes) {
    const includePath = node.getAttribute("data-include");
    if (!includePath) {
      continue;
    }

    try {
      node.innerHTML = await fetchPartial(includePath);
    } catch (error) {
      node.innerHTML = "";
      console.error(error);
    }
  }

  setActiveNavLink();
}

includePartials();
