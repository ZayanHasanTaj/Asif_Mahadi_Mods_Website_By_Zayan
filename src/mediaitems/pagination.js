// ===============================
// Wallpaper Pagination
// ===============================

const wallpaperItems = document.querySelectorAll(".wallpaper-item");
const prevBtn1 = document.getElementById("prevBtn1");
const nextBtn1 = document.getElementById("nextBtn1");

let currentWallpaperPage = 1;


// How many images per page
function getWallpapersPerPage() {

    // Mobile
    if (window.innerWidth < 640) {
        return 10;
    }

    // sm - lg
    if (window.innerWidth < 1280) {
        return 20;
    }

    // xl and above
    return 30;
}


// Show current page
function showWallpaperPage() {

    const wallpapersPerPage = getWallpapersPerPage();

    const start = (currentWallpaperPage - 1) * wallpapersPerPage;
    const end = start + wallpapersPerPage;


    wallpaperItems.forEach((item, index) => {

        if (index >= start && index < end) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }

    });


    updateWallpaperButtons();


    // Page transition
    // const container = wallpaperItems[0]?.parentElement;

    // if (container) {

    //     container.animate(
    //         [
    //             {
    //                 opacity: 0,
    //                 transform: "translateY(15px)"
    //             },
    //             {
    //                 opacity: 1,
    //                 transform: "translateY(0)"
    //             }
    //         ],
    //         {
    //             duration: 400,
    //             easing: "ease-in-out"
    //         }
    //     );

    // }

}


// Update Previous / Next buttons
function updateWallpaperButtons() {

    const wallpapersPerPage = getWallpapersPerPage();

    const totalPages = Math.ceil(
        wallpaperItems.length / wallpapersPerPage
    );


    // Previous button
    if (currentWallpaperPage === 1) {

        prevBtn1.disabled = true;

        prevBtn1.classList.add(
            "opacity-40",
            "cursor-not-allowed"
        );

    } else {

        prevBtn1.disabled = false;

        prevBtn1.classList.remove(
            "opacity-40",
            "cursor-not-allowed"
        );

    }


    // Next button
    if (currentWallpaperPage >= totalPages) {

        nextBtn1.disabled = true;

        nextBtn1.classList.add(
            "opacity-40",
            "cursor-not-allowed"
        );

    } else {

        nextBtn1.disabled = false;

        nextBtn1.classList.remove(
            "opacity-40",
            "cursor-not-allowed"
        );

    }

}


// Next button
nextBtn1.addEventListener("click", function () {

    const wallpapersPerPage = getWallpapersPerPage();

    const totalPages = Math.ceil(
        wallpaperItems.length / wallpapersPerPage
    );


    if (currentWallpaperPage < totalPages) {

        currentWallpaperPage++;

        showWallpaperPage();

    }

});


// Previous button
prevBtn1.addEventListener("click", function () {

    if (currentWallpaperPage > 1) {

        currentWallpaperPage--;

        showWallpaperPage();

    }

});


// Handle screen resize
window.addEventListener("resize", function () {

    const wallpapersPerPage = getWallpapersPerPage();

    const totalPages = Math.ceil(
        wallpaperItems.length / wallpapersPerPage
    );


    // Prevent invalid page after resize
    if (currentWallpaperPage > totalPages) {

        currentWallpaperPage = totalPages;

    }


    showWallpaperPage();

});


// Initial page
showWallpaperPage();



document.querySelectorAll(".wallpaper-item").forEach(item => {

    item.addEventListener("click", function () {

        const videoId = this.dataset.videoId;

        this.innerHTML = `
            <iframe
                class="w-full h-full"
                src="https://www.youtube.com/embed/${videoId}?autoplay=1"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
            </iframe>
        `;

    }, { once: true });

});

