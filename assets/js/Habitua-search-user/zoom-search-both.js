const incidents = [
    {
        image: "assets/img/Portrait/saqib.jpg",
        store: "S002",
        name: "Ali Hussain",
        cnic: "42201-4262132-5",
        phone: "0342****298",
        date: "2/10/2024",
        habitual: "Yes"
    },
    {
        image: "assets/img/Portrait/saqib.jpg",
        store: "S001",
        name: "Ali Hussain",
        cnic: "42201-4262132-5",
        phone: "0312****895",
        date: "2/10/2024",
        habitual: "No"
    },
    {
        image: "assets/img/Portrait/saqib.jpg",
        store: "S004",
        name: "Saqib",
        cnic: "42201-4262132-7",
        phone: "0315****564",
        date: "2/10/2023",
        habitual: "No"
    },
    {
        image: "assets/img/Portrait/saqib.jpg",
        store: "S004",
        name: "Saqib",
        cnic: "42201-4262132-7",
        phone: "0314****856",
        date: "2/10/2023",
        habitual: "Yes"
    },
];

let currentPage = 1;
const rowsPerPage = 10;

// Function to render the table rows
function renderTable(rows) {
    const tableBody = document.getElementById('incidentTable').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = ''; // Clear previous rows

    rows.forEach(row => {
        const tr = document.createElement('tr');
        tr.classList.add('text-center', 'd-table-row');

        tr.innerHTML = `
            <td><img class="img-fluid clickable-image" src="${row.image}" height="50" width="50" alt="Image"></td>
            <td>${row.store}</td>
            <td>${row.name}</td>
            <td>${row.cnic}</td>
            <td>${row.phone}</td>
            <td>${row.date}</td>
            <td class="text-center"><button class="btn btn-primary btn-sm" style="background: ${row.habitual === 'Yes' ? 'rgba(245,79,96,0.26)' : 'rgba(25,135,84,0.2)'};border-style: none;border-radius: 23px;padding-right: 14px;padding-left: 13px;font-family: Poppins, sans-serif;color: ${row.habitual === 'Yes' ? 'var(--bs-red)' : 'var(--bs-green)'};font-weight: bold;font-size: 12px;">${row.habitual}</button></td>
        `;
        
        tableBody.appendChild(tr);
    });

    // Add click event to images
    document.querySelectorAll('.clickable-image').forEach(image => {
        image.addEventListener('click', (e) => {
            openImageModal(e.target.src);
        });
    });
}

// Function to apply search filter
function applyGeneralSearch() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const filteredRows = incidents.filter(row => 
        row.name.toLowerCase().includes(searchQuery) ||
        row.store.toLowerCase().includes(searchQuery) ||
        row.cnic.toLowerCase().includes(searchQuery) ||
        row.habitual.toLowerCase().includes(searchQuery) ||
        row.date.toLowerCase().includes(searchQuery) ||                             
        row.phone.toLowerCase().includes(searchQuery)
    );
    
    renderTable(filteredRows.slice(0, rowsPerPage));
    setupPagination(filteredRows);
}

// Function to render pagination
function setupPagination(rows) {
    const pagination = document.getElementById('pagination');
    pagination.innerHTML = ''; // Clear previous pagination

    const totalPages = Math.ceil(rows.length / rowsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement('li');
        li.classList.add('page-item');
        
        const a = document.createElement('a');
        a.classList.add('page-link');
        a.href = "#";
        a.textContent = i;
        a.onclick = function() {
            currentPage = i;
            const start = (currentPage - 1) * rowsPerPage;
            const end = start + rowsPerPage;
            renderTable(rows.slice(start, end));
        };
        
        li.appendChild(a);
        pagination.appendChild(li);
    }
}

// Function to open the image modal
function openImageModal(imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    modalImage.src = imageSrc;
    modal.style.display = 'block';
}

// Function to close the image modal
function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.style.display = 'none';
}

// Initial render
renderTable(incidents.slice(0, rowsPerPage));
setupPagination(incidents);
