
  document.getElementById('searchBtn').addEventListener('click', function () {
    const cnic      = document.getElementById('cnic').value.toLowerCase().trim();
    const name      = document.getElementById('name').value.toLowerCase().trim();
    const store     = document.getElementById('store').value.toLowerCase().trim();
    const isEmployee= document.getElementById('IsEmployee').value.toLowerCase().trim();

    const tbody = document.getElementById('incidentTableBody');
    const rows  = Array.from(tbody.querySelectorAll('tr'));

    const matches   = [];
    const nonMatches= [];

    rows.forEach(row => {
      const cols    = row.querySelectorAll('td');
      const rowStore    = cols[1].textContent.toLowerCase().trim();
      const rowName     = cols[2].textContent.toLowerCase().trim();
      const rowCnic     = cols[3].textContent.toLowerCase().trim();
      const rowIsEmployee = cols[4].textContent.toLowerCase().trim();

      const isMatch = 
        (cnic === ''         || rowCnic.includes(cnic)) &&
        (name === ''         || rowName.includes(name)) &&
        (store === ''        || rowStore.includes(store)) &&
        (isEmployee === ''   || rowIsEmployee.includes(isEmployee));

      if (isMatch) matches.push(row);
      else         nonMatches.push(row);
    });

    // clear existing rows
    tbody.innerHTML = '';

    // append matches first, then the rest
    matches.concat(nonMatches).forEach(r => tbody.appendChild(r));
  });






//reset button

let originalRows = [];

document.addEventListener('DOMContentLoaded', function () {
  const tbody = document.getElementById('incidentTableBody');

  // Cache original table rows
  if (originalRows.length === 0) {
    originalRows = Array.from(tbody.querySelectorAll('tr')).map(row => row.cloneNode(true));
  }

  document.getElementById('resetBtn').addEventListener('click', function () {
    // Reset text inputs
    document.getElementById('cnic').value = '';
    document.getElementById('name').value = '';

    // Reset dropdowns to default "Select" option
    document.getElementById('store').value = '';
    document.getElementById('IsEmployee').value = '';

    // Restore the original table
    tbody.innerHTML = '';
    originalRows.forEach(row => tbody.appendChild(row.cloneNode(true)));

    // Remove "not found" row if exists
    const notFoundRow = document.querySelector('[data-notfound="true"]');
    if (notFoundRow) notFoundRow.remove();
  });
});

