
function showMessage() {
    alert("Saytimizga xush kelibsiz!");
}

function sendMessage() {
    let name = document.getElementById("name").value;

    if (name.trim() === "") {
        alert("Iltimos, ismingizni kiriting!");
    } else {
        alert("Salom, " + name + "! Xabaringiz qabul qilindi.");
        document.getElementById("name").value = "";
    }
}

function toggleMenu() {
    document.getElementById("menu").classList.toggle("active");
}
