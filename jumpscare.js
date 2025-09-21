function jumpscare() {
    const jumpscare = document.getElementById("jumpscare");

    jumpscare.style.display = "flex";

    setTimeout(() => {
        jumpscare.style.display = "none";
    }, 600);
}
