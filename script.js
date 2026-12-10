let cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    // Edit title
    let edit = card.querySelector(".edit");

    edit.addEventListener("click", () => {
        let title = card.querySelector("h2");

        let newTitle = prompt("Enter new title");

        if (newTitle !== null && newTitle.trim() !== "") {
            title.textContent = newTitle;
        }
    });

    // Toggle featured
    let feature = card.querySelector(".feature");

    feature.addEventListener("click", () => {
        card.classList.toggle("featured");
    });

    // Remove card
    let remove = card.querySelector(".remove");

    remove.addEventListener("click", () => {
        card.remove();
    });

});