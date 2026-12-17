let seasons = [];

const loadSeasonInfobox = async function (htmlFile, elementName) {
  try {
    const response = await fetch(htmlFile);

    if (!response.ok) {
      throw new Error(`Failed to load nav: ${response.status}`);
    }

    const HTML = await response.text();

    const Element = document.getElementById(elementName);

    if (Element) {
      Element.innerHTML = HTML;
      return Element;
    }
  } catch (error) {
    console.error("Error loading table:", error);
    return null;
  }
};

const buildSeasonNavigationInfobox = async function () {
  const infoboxContainer = await loadSeasonInfobox(
    `${base}/reusable/season-infobox.html`,
    "infobox",
  );
  if (!infoboxContainer) return;

  const infobox = infoboxContainer.querySelector(".infobox");
  const infoboxTitle = infobox.querySelector(".infobox-title");
  const infoboxSeason = infobox.querySelector(".infobox-season");
  const navigation = infobox.querySelector(".infobox-nav");

  const presentPath = window.location.pathname;
  const index = seasons.findIndex((s) => presentPath.includes(s.path));

  if (index === -1) return;

  const previous = index > 0 ? seasons[index - 1] : null;
  const current = seasons[index];
  const next = index < seasons.length - 1 ? seasons[index + 1] : null;

  infoboxTitle.innerHTML = `${current.infoboxTitle}`;
  const seasonLink = document.createElement("a");
  seasonLink.href = current.regularSeasonLink;
  seasonLink.textContent = current.regularSeason;
  infoboxSeason.appendChild(seasonLink);

  infobox.querySelector(".infobox-regular-season-duration").textContent =
    current.regularSeasonDuration;
  infobox.querySelector(".infobox-postseason-duration").textContent =
    current.postseasonDuration;
  infobox.querySelector(".infobox-teams").textContent = current.teams;
  infobox.querySelector(".infobox-autobids").textContent =
    current.automaticBids;
  infobox.querySelector(".infobox-atlargebids").textContent =
    current.atlargeBids;

  navigation.innerHTML = `
    <span class="infobox-nav-title">${current.navTitle}</span>
    <div class="infobox-nav-links">
      ${previous ? `<a href="${previous.path}">&#171; ${previous.year}</a>` : `<span class="nav-disabled"></span>`} 
      ${next ? `<a href="${next.path}"> ${next.year} &#187;</a>` : `<span class="nav-disabled"></span>`} 
    </div>
    `;
};

fetch(`${base}/json/season-nav-infobox.json`)
  .then((response) => response.json())
  .then((data) => {
    seasons = data.map((season) => ({
      ...season,
      path: `${base}${season.path}`,
    }));
    buildSeasonNavigationInfobox();
  })
  .catch((error) => console.error("Error fetching JSON:", error));
