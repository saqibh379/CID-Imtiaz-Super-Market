
//sirf wohi row search hogi jo table me majood hogi baki data show nhi hoga

// document.addEventListener('DOMContentLoaded', function() {
//     // Get all the filter elements
//     const filterCnic = document.getElementById('filterCnic');
//     const filterName = document.getElementById('filterName');
//     const filterStore = document.getElementById('filterStore');
//     const filterIsEmployee = document.getElementById('filterIsEmployee');
//     const filterFIR = document.getElementById('filterFIR');
//     const filterStartDate = document.getElementById('filterStartDate');
//     const filterEndDate = document.getElementById('filterEndDate');
//     const btnSearch = document.getElementById('btnSearch');
//     const btnReset = document.getElementById('btnReset');
//     const incidentTableBody = document.getElementById('incidentTableBody');
    
//     // Store original table content for reset
//     const originalTableContent = incidentTableBody.innerHTML;
//     let originalRows = Array.from(incidentTableBody.querySelectorAll('tr'));

//     // Helper: Convert MM/DD/YYYY to YYYY-MM-DD (safe)
//     function formatDateString(dateStr) {
//         if (!dateStr || !dateStr.includes('/')) return '';
//         const parts = dateStr.split('/');
//         if (parts.length !== 3) return '';
//         // padStart for month and day
//         return `${parts[2]}-${parts[0].padStart(2, '0')}-${parts[1].padStart(2, '0')}`;
//     }

//     // Search button click handler
//     btnSearch.addEventListener('click', function() {
//         // Get all filter values
//         const cnicValue = filterCnic.value.trim().toLowerCase();
//         const nameValue = filterName.value.trim().toLowerCase();
//         const storeValue = filterStore.value.toLowerCase();
//         const isEmployeeValue = filterIsEmployee.value.toLowerCase();
//         const firValue = filterFIR.value.toLowerCase();
//         const startDateValue = filterStartDate.value;
//         const endDateValue = filterEndDate.value;

//         // Get all table rows (excluding header and any "not found" rows)
//         let rows = Array.from(incidentTableBody.querySelectorAll('tr:not([data-not-found])'));
//         let hasMatch = false;

//         let matchedRows = [];
//         let unmatchedRows = [];

//         rows.forEach(row => {
//             const cells = row.querySelectorAll('td');
//             if (cells.length < 7) {
//                 unmatchedRows.push(row); // skip malformed rows
//                 return;
//             }

//             const rowStore = (cells[1]?.textContent || '').trim().toLowerCase();
//             const rowName = (cells[2]?.textContent || '').trim().toLowerCase();
//             const rowCnic = (cells[3]?.textContent || '').trim().toLowerCase();
//             const rowDateStr = (cells[4]?.textContent || '').trim();
//             const formattedRowDate = formatDateString(rowDateStr);

//             // Is Employee
//             const isEmployeeBtn = cells[5]?.querySelector('button');
//             const rowIsEmployee = isEmployeeBtn ? 
//                 (isEmployeeBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';

//             // FIR
//             const firBtn = cells[6]?.querySelector('button');
//             const rowFir = firBtn ? 
//                 (firBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';

//             // Filters
//             const matchesCnic = !cnicValue || rowCnic.includes(cnicValue);
//             const matchesName = !nameValue || rowName.includes(nameValue);
//             const matchesStore = !storeValue || rowStore.includes(storeValue);
//             const matchesIsEmployee = !isEmployeeValue || rowIsEmployee === isEmployeeValue;
//             const matchesFir = !firValue || rowFir === firValue;

//             // Date range check (only if date is valid)
//             let matchesDateRange = true;
//             if ((startDateValue || endDateValue) && formattedRowDate) {
//                 if (startDateValue && formattedRowDate < startDateValue) {
//                     matchesDateRange = false;
//                 }
//                 if (endDateValue && formattedRowDate > endDateValue) {
//                     matchesDateRange = false;
//                 }
//             }

//             if (matchesCnic && matchesName && matchesStore && matchesIsEmployee && matchesFir && matchesDateRange) {
//                 matchedRows.push(row);
//                 hasMatch = true;
//             } else {
//                 unmatchedRows.push(row);
//             }
//         });

//         // Clear the table body
//         incidentTableBody.innerHTML = '';

//         // Add matched rows first (these will appear at the top)
//         matchedRows.forEach(row => {
//             incidentTableBody.appendChild(row);
//         });

//         // Add unmatched rows after
//         unmatchedRows.forEach(row => {
//             incidentTableBody.appendChild(row);
//         });

//         // Show "Not Found" message if no matches
//         if (!hasMatch) {
//             const notFoundRow = document.createElement('tr');
//             notFoundRow.className = 'text-center';
//             notFoundRow.setAttribute('data-not-found', 'true');
//             notFoundRow.innerHTML = `
//                 <td colspan="8" style="padding: 20px; color: var(--bs-danger); font-weight: bold;">
//                     No records found matching your criteria
//                 </td>`;
//             incidentTableBody.appendChild(notFoundRow);
//         }

//         // Scroll to the top of the table
//         incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });

//     // Reset button click handler
//     btnReset.addEventListener('click', function() {
//         filterCnic.value = '';
//         filterName.value = '';
//         filterStore.value = '';
//         filterIsEmployee.value = '';
//         filterFIR.value = '';
//         filterStartDate.value = '';
//         filterEndDate.value = '';

//         incidentTableBody.innerHTML = originalTableContent;
//         originalRows = Array.from(incidentTableBody.querySelectorAll('tr'));

//         incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });
// });













//New Code notfound row up

// document.addEventListener('DOMContentLoaded', function() {
//     // Get all the filter elements
//     const filterCnic = document.getElementById('filterCnic');
//     const filterName = document.getElementById('filterName');
//     const filterStore = document.getElementById('filterStore');
//     const filterIsEmployee = document.getElementById('filterIsEmployee');
//     const filterFIR = document.getElementById('filterFIR');
//     const filterStartDate = document.getElementById('filterStartDate');
//     const filterEndDate = document.getElementById('filterEndDate');
//     const btnSearch = document.getElementById('btnSearch');
//     const btnReset = document.getElementById('btnReset');
//     const incidentTableBody = document.getElementById('incidentTableBody');
    
//     // Store original table content for reset
//     const originalTableContent = incidentTableBody.innerHTML;
//     let originalRows = Array.from(incidentTableBody.querySelectorAll('tr'));
    
//     // Search button click handler
//     btnSearch.addEventListener('click', function() {
//         // Get all filter values
//         const cnicValue = filterCnic.value.trim().toLowerCase();
//         const nameValue = filterName.value.trim().toLowerCase();
//         const storeValue = filterStore.value.toLowerCase();
//         const isEmployeeValue = filterIsEmployee.value.toLowerCase();
//         const firValue = filterFIR.value.toLowerCase();
//         const startDateValue = filterStartDate.value;
//         const endDateValue = filterEndDate.value;
        
//         // Get all table rows (excluding header and any "not found" rows)
//         let rows = Array.from(incidentTableBody.querySelectorAll('tr:not([data-not-found])'));
//         let hasMatch = false;
        
//         // Create arrays for matched and unmatched rows
//         let matchedRows = [];
//         let unmatchedRows = [];
        
//         // Loop through each row and check for matches
//         rows.forEach(row => {
//             const cells = row.querySelectorAll('td');
            
//             // Get values from each cell
//             const rowStore = cells[1].textContent.trim().toLowerCase();
//             const rowName = cells[2].textContent.trim().toLowerCase();
//             const rowCnic = cells[3].textContent.trim().toLowerCase();
//             const rowDateStr = cells[4].textContent.trim();
            
//             // Convert date to comparable format (MM/DD/YYYY to YYYY-MM-DD)
//             const rowDateParts = rowDateStr.split('/');
//             const formattedRowDate = `${rowDateParts[2]}-${rowDateParts[0].padStart(2, '0')}-${rowDateParts[1].padStart(2, '0')}`;
            
//             // Get Is Employee status from button text
//             const isEmployeeBtn = cells[5].querySelector('button');
//             const rowIsEmployee = isEmployeeBtn ? 
//                 (isEmployeeBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';
            
//             // Get FIR status from button text
//             const firBtn = cells[6].querySelector('button');
//             const rowFir = firBtn ? 
//                 (firBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';
            
//             // Check if row matches all active filters
//             const matchesCnic = !cnicValue || rowCnic.includes(cnicValue);
//             const matchesName = !nameValue || rowName.includes(nameValue);
//             const matchesStore = !storeValue || rowStore.includes(storeValue);
//             const matchesIsEmployee = !isEmployeeValue || rowIsEmployee === isEmployeeValue;
//             const matchesFir = !firValue || rowFir === firValue;
            
//             // Date range check
//             let matchesDateRange = true;
//             if (startDateValue || endDateValue) {
//                 if (startDateValue && formattedRowDate < startDateValue) {
//                     matchesDateRange = false;
//                 }
//                 if (endDateValue && formattedRowDate > endDateValue) {
//                     matchesDateRange = false;
//                 }
//             }
            
//             // Categorize row as matched or unmatched
//             if (matchesCnic && matchesName && matchesStore && 
//                 matchesIsEmployee && matchesFir && matchesDateRange) {
//                 matchedRows.push(row);
//                 hasMatch = true;
//             } else {
//                 unmatchedRows.push(row);
//             }
//         });
        
//         // Clear the table body
//         incidentTableBody.innerHTML = '';
        
//         // Show "Not Found" message at the TOP if no matches
//         if (!hasMatch) {
//             const notFoundRow = document.createElement('tr');
//             notFoundRow.className = 'text-center';
//             notFoundRow.setAttribute('data-not-found', 'true');
//             notFoundRow.innerHTML = `
//                 <td colspan="8" style="padding: 20px; color: var(--bs-danger); font-weight: bold;">
//                     No records found matching your criteria
//                 </td>`;
//             incidentTableBody.appendChild(notFoundRow);
//         }
        
//         // Add matched rows (these will appear right after the message if it exists)
//         matchedRows.forEach(row => {
//             incidentTableBody.appendChild(row);
//         });
        
//         // Add unmatched rows last
//         unmatchedRows.forEach(row => {
//             incidentTableBody.appendChild(row);
//         });
        
//         // Scroll to the top of the table
//         incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });
    
//     // Reset button click handler
//     btnReset.addEventListener('click', function() {
//         // Reset all filter fields
//         filterCnic.value = '';
//         filterName.value = '';
//         filterStore.value = '';
//         filterIsEmployee.value = '';
//         filterFIR.value = '';
//         filterStartDate.value = '';
//         filterEndDate.value = '';
        
//         // Restore original table content and order
//         incidentTableBody.innerHTML = originalTableContent;
//         originalRows = Array.from(incidentTableBody.querySelectorAll('tr'));
        
//         // Scroll to the top of the table
//         incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });
// });




















//filter search sirf matching data show hoga rows mein

//         document.addEventListener('DOMContentLoaded', function() {
//     // Get all the filter elements
//     const filterCnic = document.getElementById('filterCnic');
//     const filterName = document.getElementById('filterName');
//     const filterStore = document.getElementById('filterStore');
//     const filterIsEmployee = document.getElementById('filterIsEmployee');
//     const filterFIR = document.getElementById('filterFIR');

//     const filterStartDate = document.getElementById('filterStartDate');
//     const filterEndDate = document.getElementById('filterEndDate');
//     const btnSearch = document.getElementById('btnSearch');
//     const btnReset = document.getElementById('btnReset');
//     const incidentTableBody = document.getElementById('incidentTableBody');
    
//     // Store original table content for reset
//     const originalTableContent = incidentTableBody.innerHTML;
//     let originalRows = Array.from(incidentTableBody.querySelectorAll('tr'));
    
//     // Search button click handler
//     btnSearch.addEventListener('click', function() {
//         // Get all filter values
//         const cnicValue = filterCnic.value.trim().toLowerCase();
//         const nameValue = filterName.value.trim().toLowerCase();
//         const storeValue = filterStore.value.toLowerCase();
//         const isEmployeeValue = filterIsEmployee.value.toLowerCase();
//         const firValue = filterFIR.value.toLowerCase();
        
//         const postedValue = filterPoster.value.toLowerCase();
        
//         const startDateValue = filterStartDate.value;
//         const endDateValue = filterEndDate.value;
        
//         // Get all table rows (excluding header and any "not found" rows)
//         let rows = Array.from(incidentTableBody.querySelectorAll('tr:not([data-not-found])'));
//         let hasMatch = false;
        
//         // Create arrays for matched and unmatched rows
//         let matchedRows = [];
//         let unmatchedRows = [];
        
//         // Loop through each row and check for matches
//         rows.forEach(row => {
//             const cells = row.querySelectorAll('td');
            
//             // Get values from each cell
//             const rowStore = cells[1].textContent.trim().toLowerCase();
//             const rowName = cells[2].textContent.trim().toLowerCase();
//             const rowCnic = cells[3].textContent.trim().toLowerCase();
//             const rowDateStr = cells[4].textContent.trim();
            
//             // Convert date to comparable format (MM/DD/YYYY to YYYY-MM-DD)
//             const rowDateParts = rowDateStr.split('/');
//             const formattedRowDate = `${rowDateParts[2]}-${rowDateParts[0].padStart(2, '0')}-${rowDateParts[1].padStart(2, '0')}`;
            
//             // Get Is Employee status from button text
//             const isEmployeeBtn = cells[5].querySelector('button');
//             const rowIsEmployee = isEmployeeBtn ? 
//                 (isEmployeeBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';
            
//             // Get FIR status from button text
//             const firBtn = cells[6].querySelector('button');
    
//             const rowFir = firBtn ? 
//                 (firBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';
            
            
            
         
            
            
            
//             // Check if row matches all active filters
//             const matchesCnic = !cnicValue || rowCnic.includes(cnicValue);
//             const matchesName = !nameValue || rowName.includes(nameValue);
//             const matchesStore = !storeValue || rowStore.includes(storeValue);
//             const matchesIsEmployee = !isEmployeeValue || rowIsEmployee === isEmployeeValue;
//             const matchesFir = !firValue || rowFir === firValue;
            
            
             
            
            
//             // Date range check
//             let matchesDateRange = true;
//             if (startDateValue || endDateValue) {
//                 if (startDateValue && formattedRowDate < startDateValue) {
//                     matchesDateRange = false;
//                 }
//                 if (endDateValue && formattedRowDate > endDateValue) {
//                     matchesDateRange = false;
//                 }
//             }
            
//             // Categorize row as matched or unmatched
//             if (matchesCnic && matchesName && matchesStore && 
//                 matchesIsEmployee && matchesFir && matchesDateRange) {
//                 matchedRows.push(row);
//                 hasMatch = true;
//             } else {
//                 unmatchedRows.push(row);
//             }
//         });
        
//         // Clear the table body
//         incidentTableBody.innerHTML = '';
        
//         // Sirf matched rows dikhayein
//         if (matchedRows.length > 0) {
//             matchedRows.forEach(row => {
//                 incidentTableBody.appendChild(row);
//             });
//         } else {
//             // Agar koi match nahi hui to message dikhayein
//             const notFoundRow = document.createElement('tr');
//             notFoundRow.className = 'text-center';
//             notFoundRow.setAttribute('data-not-found', 'true');
//             notFoundRow.innerHTML = `
//                 <td colspan="8" style="padding: 20px; color: var(--bs-danger); font-weight: bold;">
//                     No records found matching your criteria
//                 </td>`;
//             incidentTableBody.appendChild(notFoundRow);
//         }
        
//         // Scroll to the top of the table
//         incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });
    
//     // Reset button click handler
//     btnReset.addEventListener('click', function() {
//         // Reset all filter fields
//         filterCnic.value = '';
//         filterName.value = '';
//         filterStore.value = '';
//         filterIsEmployee.value = '';
//         filterFIR.value = '';
        
    
        
        
//         filterStartDate.value = '';
//         filterEndDate.value = '';
        
//         // Restore original table content and order
//         incidentTableBody.innerHTML = originalTableContent;
//         originalRows = Array.from(incidentTableBody.querySelectorAll('tr'));
        
//         // Scroll to the top of the table
//         incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     });
// });























document.addEventListener('DOMContentLoaded', function () {
    const filterCnic = document.getElementById('filterCnic');
    const filterName = document.getElementById('filterName');
    const filterStore = document.getElementById('filterStore');
    const filterIsEmployee = document.getElementById('filterIsEmployee');
    const filterFIR = document.getElementById('filterFIR');
    const filterIsPosted = document.getElementById('filterIsPosted');
    const filterStartDate = document.getElementById('filterStartDate');
    const filterEndDate = document.getElementById('filterEndDate');
    const btnSearch = document.getElementById('btnSearch');
    const btnReset = document.getElementById('btnReset');
    const incidentTableBody = document.getElementById('incidentTableBody');

    // Clone original rows on page load (deep copy of all rows)
    let originalRows = Array.from(incidentTableBody.querySelectorAll('tr')).map(row => row.cloneNode(true));

    // Search button click
    btnSearch.addEventListener('click', function () {
        const cnicValue = filterCnic.value.trim().toLowerCase();
        const nameValue = filterName.value.trim().toLowerCase();
        const storeValue = filterStore.value.toLowerCase();
        const isEmployeeValue = filterIsEmployee.value.toLowerCase();
        const firValue = filterFIR.value.toLowerCase();
        const isPostedValue = filterIsPosted.value.toLowerCase();
        const startDateValue = filterStartDate.value;
        const endDateValue = filterEndDate.value;

        let rows = originalRows.map(row => row.cloneNode(true)); // Always start from fresh copy
        let matchedRows = [];

        rows.forEach(row => {
            const cells = row.querySelectorAll('td');

            const rowStore = cells[1].textContent.trim().toLowerCase();
            const rowName = cells[2].textContent.trim().toLowerCase();
            const rowCnic = cells[3].textContent.trim().toLowerCase();
            const rowDateStr = cells[4].textContent.trim();

            const rowDateParts = rowDateStr.split('/');
            const formattedRowDate = `${rowDateParts[2]}-${rowDateParts[0].padStart(2, '0')}-${rowDateParts[1].padStart(2, '0')}`;

            const isEmployeeBtn = cells[5].querySelector('button');
            const rowIsEmployee = isEmployeeBtn ?
                (isEmployeeBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';

            const firBtn = cells[6].querySelector('button');
            const rowFir = firBtn ?
                (firBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';

            const isPostedBtn = cells[7].querySelector('button');
            const rowIsPosted = isPostedBtn ?
                (isPostedBtn.textContent.trim().toLowerCase().includes('yes') ? 'yes' : 'no') : '';

            const matchesCnic = !cnicValue || rowCnic.includes(cnicValue);
            const matchesName = !nameValue || rowName.includes(nameValue);
            const matchesStore = !storeValue || rowStore.includes(storeValue);
            const matchesIsEmployee = !isEmployeeValue || rowIsEmployee === isEmployeeValue;
            const matchesFir = !firValue || rowFir === firValue;
            const matchesIsPosted = !isPostedValue || rowIsPosted === isPostedValue;

            let matchesDateRange = true;
            if (startDateValue && formattedRowDate < startDateValue) {
                matchesDateRange = false;
            }
            if (endDateValue && formattedRowDate > endDateValue) {
                matchesDateRange = false;
            }

            if (
                matchesCnic &&
                matchesName &&
                matchesStore &&
                matchesIsEmployee &&
                matchesFir &&
                matchesIsPosted &&
                matchesDateRange
            ) {
                matchedRows.push(row);
            }
        });

        incidentTableBody.innerHTML = '';
        if (matchedRows.length > 0) {
            matchedRows.forEach(row => incidentTableBody.appendChild(row));
        } else {
            const notFoundRow = document.createElement('tr');
            notFoundRow.className = 'text-center';
            notFoundRow.setAttribute('data-not-found', 'true');
            notFoundRow.innerHTML = `
                <td colspan="9" style="padding: 20px; color: var(--bs-danger); font-weight: bold;">
                    No records found matching your criteria
                </td>`;
            incidentTableBody.appendChild(notFoundRow);
        }

        incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Reset button
    btnReset.addEventListener('click', function () {
        filterCnic.value = '';
        filterName.value = '';
        filterStore.value = '';
        filterIsEmployee.value = '';
        filterFIR.value = '';
        filterIsPosted.value = '';
        filterStartDate.value = '';
        filterEndDate.value = '';

        incidentTableBody.innerHTML = '';
        originalRows.forEach(row => {
            incidentTableBody.appendChild(row.cloneNode(true));
        });

        incidentTableBody.parentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});













