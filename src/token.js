const tokens = document.querySelectorAll(".token");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentPage = 1;


// ------------------------------------
// How many tokens should show?
// ------------------------------------
function getTokensPerPage() {

    // Small screen
    if (window.innerWidth < 768) {
        return 10;
    }

    // md and above
    return 20;
}


// ------------------------------------
// Show tokens
// ------------------------------------
function showTokens() {

    const tokensPerPage = getTokensPerPage();

    const start = (currentPage - 1) * tokensPerPage;
    const end = start + tokensPerPage;

    tokens.forEach((token, index) => {

        if (index >= start && index < end) {
            token.style.display = "flex";
        } else {
            token.style.display = "none";
        }

    });


    // ------------------------------------
    // Fade In Animation
    // ------------------------------------
    const WalSec = document.querySelector(".WalSec");

    WalSec.style.animation = "none";

    // Force browser to restart animation
    WalSec.offsetHeight;

    // WalSec.style.animation = "pageFade 0.5s ease-in-out";


    updateButtons();
}


// ------------------------------------
// Update Previous / Next buttons
// ------------------------------------
function updateButtons() {

    const tokensPerPage = getTokensPerPage();

    const totalPages = Math.ceil(tokens.length / tokensPerPage);

    // Previous button
    prevBtn.disabled = currentPage === 1;

    // Next button
    nextBtn.disabled = currentPage === totalPages;

    // Visual effect
    if (prevBtn.disabled) {
        prevBtn.classList.add("opacity-40", "cursor-not-allowed");
    } else {
        prevBtn.classList.remove("opacity-40", "cursor-not-allowed");
    }

    if (nextBtn.disabled) {
        nextBtn.classList.add("opacity-40", "cursor-not-allowed");
    } else {
        nextBtn.classList.remove("opacity-40", "cursor-not-allowed");
    }
}


// ------------------------------------
// NEXT button
// ------------------------------------
nextBtn.addEventListener("click", () => {

    const tokensPerPage = getTokensPerPage();

    const totalPages = Math.ceil(tokens.length / tokensPerPage);

    if (currentPage < totalPages) {
        currentPage++;
        showTokens();
    }

});


// ------------------------------------
// PREVIOUS button
// ------------------------------------
prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {
        currentPage--;
        showTokens();
    }

});


// ------------------------------------
// If screen size changes
// ------------------------------------
window.addEventListener("resize", () => {

    const tokensPerPage = getTokensPerPage();

    const totalPages = Math.ceil(tokens.length / tokensPerPage);

    // Make sure current page still exists
    if (currentPage > totalPages) {
        currentPage = totalPages;
    }

    showTokens();

});


// ------------------------------------
// Start
// ------------------------------------
showTokens();




// for image download and preview.

function openPreview(imageSrc) {

        const preview = document.getElementById("imagePreview");
        const image = document.getElementById("previewImage");
        const download = document.getElementById("previewDownload");

        // Set image
        image.src = imageSrc;

        // Set download link
        download.href = imageSrc;

        // Show preview
        preview.classList.remove("hidden");
        preview.classList.add("flex");

        // Stop background scrolling
        document.body.style.overflow = "hidden";
    }


    function closePreview() {

        const preview = document.getElementById("imagePreview");

        // Hide preview
        preview.classList.add("hidden");
        preview.classList.remove("flex");

        // Enable scrolling again
        document.body.style.overflow = "";
    }


    // Press ESC to close
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" || event.key === "Esc") {

            const preview = document.getElementById("imagePreview");

            if (preview && !preview.classList.contains("hidden")) {
                closePreview();
            }

        }

    });