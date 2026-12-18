const loadReusableSortableTableHTML = function (
  htmlFile,
  elementName,
  tableID,
) {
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
        const getTableID = document.getElementById(tableID);
        new DataTable(getTableID);
      }
    })
    .catch((error) => {
      console.error("Error loading table:", error);
    });
};

loadReusableSortableTableHTML(
  `${base}/reusable/cpc-appearances-table.html`,
  "cpc-appearances-table",
  "cpc-appearances",
);
