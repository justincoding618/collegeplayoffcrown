// Define all the functions first
const loadReusableHTML = function (htmlFile, elementName) {
  fetch(htmlFile)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Failed to load nav: ${response.status}`);
      }
      return response.text();
    })
    .then((HTML) => {
      const Element = document.getElementById(elementName);
      if (Element) {
        Element.innerHTML = HTML;
      }
    })
    .catch((error) => {
      console.error("Error loading table:", error);
    });
};

const loadHeadFeature = function (rel, File, type = "") {
  const link = document.createElement("link");
  link.rel = rel;
  link.href = File;
  link.type = type;
  document.head.appendChild(link);
};

const showSideBar = function () {
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display = "flex";
};
const hideSideBar = function () {
  const sidebar = document.querySelector(".sidebar");
  sidebar.style.display = "none";
};

function toggleSubMenu(button) {
  if (!button.nextElementSibling.classList.contains("show")) {
    closeAllSubMenus();
  }

  button.nextElementSibling.classList.toggle("show");
  button.classList.toggle("rotate");

  if (sidebar.classList.contains("close")) {
    sidebar.classList.toggle("close");
    toggleButton.classList.toggle("rotate");
  }
}

function closeAllSubMenus() {
  Array.from(sidebar.getElementsByClassName("show")).forEach((ul) => {
    ul.classList.remove("show");
    ul.previousElementSibling.classList.remove("rotate");
  });
}

const base = "/collegeplayoffcrown";

$(function () {
  $("#navbar-placeholder").load(`${base}/reusable/navbar.html`);
});
$(function () {
  $("#footer").load(`${base}/reusable/footer.html`);
});
$(function () {
  $("#season-nav").load(`${base}/reusable/season-navbar.html`);
});

loadReusableHTML(
  `${base}/reusable/under-construction.html`,
  "under-construction",
);
loadReusableHTML(`${base}/reusable/cpc-table.html`, "season-table");
loadReusableHTML(`${base}/reusable/homefield.html`, "homefield");
loadReusableHTML(
  `${base}/reusable/homefieldquarterfinal.html`,
  "homefieldquarterfinal",
);
loadReusableHTML(`${base}/reusable/cpcbowltablevera.html`, "cpcbowltablevera");
loadReusableHTML(`${base}/reusable/cpcbowltableverb.html`, "cpcbowltableverb");
loadReusableHTML(`${base}/reusable/cpcbowltableverc.html`, "cpcbowltableverc");

loadHeadFeature("preconnect", "https://fonts.googleapis.com");
loadHeadFeature("preconnect", "https://fonts.gstatic.com");
loadHeadFeature(
  "stylesheet",
  "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap",
);
loadHeadFeature("stylesheet", `${base}/css/style.css`);
loadHeadFeature(
  "stylesheet",
  "https://cdn.datatables.net/v/dt/dt-3.1.5/datatables.min.css",
);
loadHeadFeature(
  "stylesheet",
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200",
);
loadHeadFeature("stylesheet", "/css/season-infobox.css");
loadHeadFeature("stylesheet", "/css/bracket.css");
loadHeadFeature(
  "icon",
  "https://images.icon-icons.com/1465/PNG/512/669americanfootball_100217.png",
  "x/image",
);
