// Pagination + Animation

const cards = document.querySelectorAll(".card");

let currentPage = 1;

/* Responsive Cards Per Page */

function getCardsPerPage(){

    if(window.innerWidth >= 1024){

        // lg
        return 12;

    }

    else if(window.innerWidth >= 768){

        // md
        return 12;

    }

    else{

        // sm/mobile
        return 10;

    }

}

/* Show Page */

function showPage(page){

    const cardsPerPage = getCardsPerPage();

    const start = (page - 1) * cardsPerPage;

    const end = start + cardsPerPage;

    cards.forEach((card, index) => {

        if(index >= start && index < end){

            card.style.display = "block";

            setTimeout(() => {

                card.style.opacity = "1";

                card.style.transform = "translateY(0px)";

            }, 50);

        }

        else{

            card.style.display = "none";

        }

    });

}

/* Fade Animation */

function changePage(newPage){

    cards.forEach((card) => {

        card.style.opacity = "0";

        card.style.transform = "translateY(10px)";

    });

    setTimeout(() => {

        currentPage = newPage;

        showPage(currentPage);

    }, 400);

}

/* Initial Load */

showPage(currentPage);

/* Next Button */

document.getElementById("nextBtn")
.addEventListener("click", () => {

    const cardsPerPage = getCardsPerPage();

    if(currentPage * cardsPerPage < cards.length){

        changePage(currentPage + 1);

    }

});

/* Prev Button */

document.getElementById("prevBtn")
.addEventListener("click", () => {

    if(currentPage > 1){

        changePage(currentPage - 1);

    }

});

/* Auto Refresh On Resize */

window.addEventListener("resize", () => {

    showPage(currentPage);

});