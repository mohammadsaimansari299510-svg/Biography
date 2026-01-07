function toggleMenu() {
    var menu = document.getElementById("slideMenu");
    var overlay = document.getElementById("menuOverlay");

    if (menu.classList.contains("active")) {
        menu.classList.remove("active");
        if (overlay) overlay.classList.remove("active");
    } else {
        menu.classList.add("active");
        if (overlay) overlay.classList.add("active");
    }
}

// Close menu when clicking outside (on overlay)
document.addEventListener('DOMContentLoaded', function () {
    // Create overlay if it doesn't exist in HTML (optional, but good practice)
    if (!document.getElementById("menuOverlay")) {
        var overlay = document.createElement("div");
        overlay.id = "menuOverlay";
        overlay.className = "menu-overlay";
        overlay.onclick = toggleMenu;
        document.body.appendChild(overlay);
    } else {
        document.getElementById("menuOverlay").onclick = toggleMenu;
    }
});
