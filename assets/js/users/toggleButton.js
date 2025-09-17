document.getElementById("toggleButton").addEventListener("click", function () {
    const button = this;

    if (button.innerText === "Active") {
        button.innerText = "Deactive";
        button.style.background = "red";
    } else {
        button.innerText = "Active";
        button.style.background = "var(--bs-green)";
    }
});