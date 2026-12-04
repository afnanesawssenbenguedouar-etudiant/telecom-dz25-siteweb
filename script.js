
function afficherModules(id) {
    let modules = document.getElementById(id);

    if (modules.style.display === "none") {
        modules.style.display = "block";
    } else {
        modules.style.display = "none";
    }
}
