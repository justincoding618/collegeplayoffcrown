const loadHeadFeature = function (rel, File, type = "") {
  const link = document.createElement("link");
  link.rel = rel;
  link.href = File;
  link.type = type;
  document.head.appendChild(link);
};

const base = "/collegeplayoffcrown";

loadHeadFeature("stylesheet", `${base}/css/style.css`);
loadHeadFeature(
  "stylesheet",
  "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap",
);
loadHeadFeature(
  "icon",
  "https://images.icon-icons.com/1465/PNG/512/669americanfootball_100217.png",
  "x/image",
);
