document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll("section");

    // Show sections when scrolling
    function showSectionsOnScroll() {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                section.classList.add("show");
            }
        });
    }

    // Smooth scrolling when clicking navigation links
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href").substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70,
                    behavior: "smooth"
                });
            }
        });
    });

    // Toggle project descriptions
    document.querySelectorAll(".project-item").forEach(project => {
        project.addEventListener("click", function () {
            const description = this.querySelector(".project-description");
            if (description.style.display === "none" || description.style.display === "") {
                description.style.display = "block";
            } else {
                description.style.display = "none";
            }
        });
    });

    // Run function when page loads & when scrolling
    window.addEventListener("scroll", showSectionsOnScroll);
    showSectionsOnScroll(); // Run on page load
});
