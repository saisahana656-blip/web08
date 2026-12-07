
document.addEventListener("DOMContentLoaded", function () {

    // Select elements
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    const teamFilter = document.getElementById("teamFilter");
    const matchContainer = document.getElementById("matchContainer");
    const matchCards = document.querySelectorAll(".match-card");

    const gridBtn = document.getElementById("gridBtn");
    const listBtn = document.getElementById("listBtn");

    const noMatches = document.getElementById("noMatches");

    // Hamburger menu
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close mobile menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });

    // Filter matches by team
    teamFilter.addEventListener("change", function () {
        const selectedTeam = teamFilter.value;
        let visibleMatches = 0;

        matchCards.forEach(function (card) {
            const teams = card.dataset.teams.split(" ");

            if (selectedTeam === "all" || teams.includes(selectedTeam)) {
                card.style.display = "";
                visibleMatches++;
            } else {
                card.style.display = "none";
            }
        });

        noMatches.hidden = visibleMatches !== 0;
    });

    // Grid view
    gridBtn.addEventListener("click", function () {
        matchContainer.classList.remove("list-view");

        gridBtn.classList.add("active");
        listBtn.classList.remove("active");
    });

    // List view
    listBtn.addEventListener("click", function () {
        matchContainer.classList.add("list-view");

        listBtn.classList.add("active");
        gridBtn.classList.remove("active");
    });

});
