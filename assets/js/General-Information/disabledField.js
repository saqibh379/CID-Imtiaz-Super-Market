  // Get all the select elements on the page
    const selectElements = document.querySelectorAll('.form-select-sm');

    // Attach event listeners to each select element
    selectElements.forEach(selectElement => {
        selectElement.addEventListener('change', () => {
            // Find the corresponding textarea within the same parent container
            const parentDiv = selectElement.closest('div');
            const textareaElement = parentDiv.querySelector('textarea');

            // Enable or disable the textarea based on the selected value
            if (selectElement.value === "yes") {
                textareaElement.disabled = false;
                textareaElement.style.backgroundColor = "";
            } else if (selectElement.value === "no") {
                textareaElement.disabled = true;
                textareaElement.style.backgroundColor = "lightgray";
            } else {
                textareaElement.disabled = true;
                textareaElement.style.backgroundColor = "";
            }
        });
    });