document.getElementById("nic").addEventListener("input", function () {
  let nicInput = this;
  let value = nicInput.value.replace(/[^0-9]/g, ""); // Remove all non-numeric characters

  // Ensure formatting with dashes
  if (value.length > 5 && value.length <= 12) {
    value = value.slice(0, 5) + "-" + value.slice(5); // Add first dash
  }
  if (value.length > 12) {
    value = value.slice(0, 5) + "-" + value.slice(5, 12) + "-" + value.slice(12); // Add second dash
  }

  // Limit to the NIC length of 15 characters (including dashes)
  if (value.length > 15) {
    value = value.slice(0, 15);
  }

  nicInput.value = value; // Update the input field with the formatted value

  // Handle empty input field
  if (value === "") {
    nicInput.style.border = ""; // Reset to normal/default border
    return;
  }

  // Validate NIC format
  const nicRegex = /^\d{5}-\d{7}-\d{1}$/; // Standard NIC format
  if (nicRegex.test(value)) {
    nicInput.style.border = "2px solid green"; // Valid NIC format
  } else {
    nicInput.style.border = "2px solid red"; // Invalid NIC format
  }
});
