document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const tbody = document.querySelector('#dataTable tbody');
    const allRows = Array.from(tbody.querySelectorAll('tr'));

    // Create "No Data" row
    const noDataRow = document.createElement('tr');
    const noDataCell = document.createElement('td');
    noDataCell.colSpan = allRows[0].cells.length;
    noDataCell.textContent = 'No data available';
    noDataCell.style.textAlign = 'center';
    noDataCell.style.fontWeight = 'bold';
    noDataRow.appendChild(noDataCell);

    function applyGeneralSearch() {
        const input = searchInput.value.toLowerCase().trim();
        let matchingRows = [];

        tbody.innerHTML = ''; // Clear the table

        if (input === '') {
            allRows.forEach(row => {
                row.style.display = '';
                tbody.appendChild(row);
            });
            return;
        }

        allRows.forEach(row => {
            const store = row.cells[2].textContent.toLowerCase();
            const name = row.cells[3].textContent.toLowerCase();
            const cnic = row.cells[4].textContent.toLowerCase();
            const date = row.cells[5].textContent.toLowerCase();
            const isemployee = row.cells[6].textContent.toLowerCase();
            const fir = row.cells[7].textContent.toLowerCase();

            const isMatch = store.includes(input) || name.includes(input) || cnic.includes(input) || date.includes(input) || isemployee.includes(input) || fir.includes(input);
            if (isMatch) matchingRows.push(row);
        });

        if (matchingRows.length > 0) {
            matchingRows.forEach(row => tbody.appendChild(row));
        } else {
            tbody.appendChild(noDataRow);
        }
    }

    // Attach input listener for real-time effect
    searchInput.addEventListener('input', applyGeneralSearch);
});

















// //print posted data only

// document.addEventListener('DOMContentLoaded', () => {
//     const printButtons = document.querySelectorAll('.btn-primary svg.bi-printer');

//     printButtons.forEach(icon => {
//         icon.closest('a').addEventListener('click', function (e) {
//             const row = this.closest('tr');
//             const postedText = row.cells[6].textContent.trim().toLowerCase();

//             if (postedText === 'no') {
//                 e.preventDefault();
//                 alert("Please post the data first. Click the View button to post it");
//             } 
//             // Else part not needed, because default behavior is to go to the link
//         });
//     });
// });


