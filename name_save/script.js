function saveName() {
    let name = document.getElementById("nameInput").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

function changeColor() {
    document.body.style.background = "#065f46";
}

// Load saved name on refresh
window.onload = function () {
    let savedName = localStorage.getItem("username");

    if (savedName) {
        document.getElementById("output").innerText = "Welcome back, " + savedName + " 👋";
    }
}