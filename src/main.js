// for Menu ;

let menu = document.getElementById("menu");
let cross = document.getElementById("cross");
let menuItem = document.getElementById("menuItem");

// for search all
let search = document.getElementById("search");
let searchAll = document.getElementById("searchAll");
let closeAll = document.getElementById("closeAll");
let input1 = document.getElementById("input1");
let navAll = document.getElementById("navAll");
let search1 = document.getElementById("search1");
let glass1st = document.getElementById("glass1st");


// for Menu Button
menu.addEventListener('click', () => {

    // Menu Animation
    menuItem.classList.remove("max-h-0");
    menuItem.classList.add("max-h-[100vh]");

    // Play z-index
    menu.classList.add("z-10");
    menu.classList.remove("z-20");
    cross.classList.add("z-20");
    cross.classList.remove("z-10");
    // play Opacity
    menu.classList.add("opacity-0");
    menu.classList.remove("opacity-100");
    
    cross.classList.remove("opacity-0");
    cross.classList.add("opacity-100");

    //Scrollbar hide
    document.body.style.overflow = "hidden";
});

cross.addEventListener('click', () =>{
    // Menu Animation
    menuItem.classList.add("max-h-0");
    menuItem.classList.remove("max-h-[100vh]");

    // play z-index
    menu.classList.add("z-20");
    menu.classList.remove("z-10");
    cross.classList.add("z-20");
    cross.classList.remove("z-20");
    // play Opacity
    menu.classList.add("opacity-100");
    menu.classList.remove("opacity-0");

    cross.classList.remove("opacity-100");
    cross.classList.add("opacity-0");

    //Scrollbar show
    document.body.style.overflow = "auto";
});

// for Search Button
search.addEventListener('click', () => {
    searchAll.classList.remove("max-h-0");
    searchAll.classList.add("max-h-[100vh]");
    navAll.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    input1.focus();
});

closeAll.addEventListener('click', () => {
    searchAll.classList.remove("max-h-[100vh]");
    searchAll.classList.add("max-h-0");
    navAll.classList.add("hidden");
    document.body.style.overflow = "auto";
});

// for big screen Search input
search1.addEventListener('click', () => {
    searchAll.classList.remove("max-h-0");
    searchAll.classList.add("max-h-[100vh]");
    navAll.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    input1.focus();
})

glass1st.addEventListener('click', () => {
    searchAll.classList.remove("max-h-0");
    searchAll.classList.add("max-h-[100vh]");
    navAll.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    input1.focus();
})






// search input animation
const input = document.getElementById("search1");

const texts = [
    "Search...",
    "Explore...",
    "Type something...",
    "Find mods...",
    "Search for modifications..."
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    let currentText = texts[textIndex];

    if (!isDeleting) {
        input.setAttribute(
            "placeholder",
            currentText.substring(0, charIndex + 1)
        );

        charIndex++;

        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        input.setAttribute(
            "placeholder",
            currentText.substring(0, charIndex - 1)
        );

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();







// for mobile footer menu

// let aMods = document.getElementById("aMods");
// let dMods = document.getElementById("dMods");
// let sMods = document.getElementById("sMods");
// let cMods = document.getElementById("cMods");

// let first = document.getElementById("first");
// let second = document.getElementById("second");
// let third = document.getElementById("third");
// let fourth = document.getElementById("fourth");

// let angle1 = document.getElementById("angle1");
// let angle2 = document.getElementById("angle2");
// let angle3 = document.getElementById("angle3");
// let angle4 = document.getElementById("angle4");

// aMods.addEventListener('click', () => {
//     first.classList.toggle("max-h-0");
//     first.classList.toggle("max-h-96");

//     first.classList.toggle("opacity-0");
//     first.classList.toggle("opacity-100");

//     angle1.classList.toggle("rotate-180");
// });

// dMods.addEventListener('click', () => {
//     second.classList.toggle("max-h-0");
//     second.classList.toggle("max-h-96");

//     second.classList.toggle("opacity-0");
//     second.classList.toggle("opacity-100");

//     angle2.classList.toggle("rotate-180");
// });

// sMods.addEventListener('click', () => {
//     third.classList.toggle("max-h-0");
//     third.classList.toggle("max-h-96");

//     third.classList.toggle("opacity-0");
//     third.classList.toggle("opacity-100");

//     angle3.classList.toggle("rotate-180");
// });

// cMods.addEventListener('click', () => {
//     fourth.classList.toggle("max-h-0");
//     fourth.classList.toggle("max-h-96");

//     fourth.classList.toggle("opacity-0");
//     fourth.classList.toggle("opacity-100");

//     angle4.classList.toggle("rotate-180");
// });

const mods = [
{ button: aMods, content: first, angle: angle1 },
{ button: dMods, content: second, angle: angle2 },
{ button: sMods, content: third, angle: angle3 },
{ button: cMods, content: fourth, angle: angle4 }
];

mods.forEach(({ button, content, angle }) => {


button.addEventListener("click", () => {

    // Check if this section is already open
    const isOpen = content.classList.contains("max-h-96");

    // Close ALL sections
    mods.forEach(({ content, angle }) => {
        content.classList.remove("max-h-96", "opacity-100");
        content.classList.add("max-h-0", "opacity-0");

        angle.classList.remove("rotate-180");
    });

    // If it was closed, open it
    if (!isOpen) {
        content.classList.remove("max-h-0", "opacity-0");
        content.classList.add("max-h-96", "opacity-100");

        angle.classList.add("rotate-180");
    }

});


});





// =========================
// GET ELEMENTS
// =========================

let menuBackdrop = document.getElementById("menuBackdrop");

let hero = document.getElementById("hero");

let liGames = document.getElementById("liGames");
let forGames = document.getElementById("forGames");
let navGames = document.getElementById("navGames");
let gameAngle = document.getElementById("gameAngle");

let liMods = document.getElementById("liMods");
let forMods = document.getElementById("forMods");
let navMods = document.getElementById("navMods");
let modAngle = document.getElementById("modAngle");

// let liCollections = document.getElementById("liCollections");
// let forCollections = document.getElementById("forCollections");
// let navCollections = document.getElementById("navCollections");
// let collAngle = document.getElementById("collAngle");

let liMedia = document.getElementById("liMedia");
let forMedia = document.getElementById("forMedia");
let navMedia = document.getElementById("navMedia");
let medAngle = document.getElementById("medAngle");

let liCommunity = document.getElementById("liCommunity");
let forCommunity = document.getElementById("forCommunity");
let navCommunity = document.getElementById("navCommunity");
let comAngle = document.getElementById("comAngle");

let liSupport = document.getElementById("liSupport");
let forSupport = document.getElementById("forSupport");
let navSupport = document.getElementById("navSupport");
let supAngle = document.getElementById("supAngle");

let liColor = document.getElementById("liColor");
let forColor = document.getElementById("forColor");
let navColor = document.getElementById("navColor");
let colorAngle = document.getElementById("colorAngle");



  // =========================
  // OPEN MENU FUNCTION
  // =========================

function openMenu(menu, nav, angle) {

    menu.classList.remove("min-h-0", "py-0", "opacity-0");

    menu.classList.add("min-h-90", "py-10", "opacity-100");

    nav.classList.remove("opacity-0");

    nav.classList.add("opacity-100");

    angle.classList.add("rotate-180");

    showBackdrop();

}



  // =========================
  // CLOSE MENU FUNCTION
  // =========================

function closeMenu(menu, nav, angle) {

    menu.classList.remove("min-h-90", "py-10", "opacity-100");

    menu.classList.add("min-h-0", "py-0", "opacity-0");

    nav.classList.remove("opacity-100");

    nav.classList.add("opacity-0");

    angle.classList.remove("rotate-180");

}



  // =========================
  // GAMES MENU
  // =========================

liGames.addEventListener("mouseenter", () => {

    closeMenu(forMods, navMods, modAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forMedia, navMedia, medAngle);
    closeMenu(forCommunity, navCommunity, comAngle);
    closeMenu(forSupport, navSupport, supAngle);
    closeMenu(forColor, navColor, colorAngle);

    openMenu(forGames, navGames, gameAngle);

});



  // =========================
  // MODS MENU
  // =========================

liMods.addEventListener("mouseenter", () => {

    closeMenu(forGames, navGames, gameAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forMedia, navMedia, medAngle);
    closeMenu(forCommunity, navCommunity, comAngle);
    closeMenu(forSupport, navSupport, supAngle);
    closeMenu(forColor, navColor, colorAngle);

    openMenu(forMods, navMods, modAngle);

});



  // =========================
  // COLLECTIONS MENU
  // =========================

// liCollections.addEventListener("mouseenter", () => {

//     closeMenu(forGames, navGames, gameAngle);
//     closeMenu(forMods, navMods, modAngle);
//     closeMenu(forMedia, navMedia, medAngle);
//     closeMenu(forCommunity, navCommunity, comAngle);
//     closeMenu(forSupport, navSupport, supAngle);
//     closeMenu(forColor, navColor, colorAngle);

//     openMenu(forCollections, navCollections, collAngle);

// });



  // =========================
  // MEDIA MENU
  // =========================

liMedia.addEventListener("mouseenter", () => {

    closeMenu(forGames, navGames, gameAngle);
    closeMenu(forMods, navMods, modAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forCommunity, navCommunity, comAngle);
    closeMenu(forSupport, navSupport, supAngle);
    closeMenu(forColor, navColor, colorAngle);

    openMenu(forMedia, navMedia, medAngle);

});



  // =========================
  // COMMUNITY MENU
  // =========================

liCommunity.addEventListener("mouseenter", () => {

    closeMenu(forGames, navGames, gameAngle);
    closeMenu(forMods, navMods, modAngle);
    closeMenu(forMedia, navMedia, medAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forSupport, navSupport, supAngle);
    closeMenu(forColor, navColor, colorAngle);

    openMenu(forCommunity, navCommunity, comAngle);

});



  // =========================
  // SUPPORT MENU
  // =========================

liSupport.addEventListener("mouseenter", () => {

    closeMenu(forGames, navGames, gameAngle);
    closeMenu(forMods, navMods, modAngle);
    closeMenu(forMedia, navMedia, medAngle);
    closeMenu(forCommunity, navCommunity, comAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forColor, navColor, colorAngle);

    openMenu(forSupport, navSupport, supAngle);

});



  // =========================
  // Color MENU
  // =========================

liColor.addEventListener("mouseenter", () => {

    closeMenu(forGames, navGames, gameAngle);
    closeMenu(forMods, navMods, modAngle);
    closeMenu(forMedia, navMedia, medAngle);
    closeMenu(forCommunity, navCommunity, comAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forSupport, navSupport, supAngle);

    openMenu(forColor, navColor, colorAngle);

});



  // =========================
  // CLOSE ALL MENUS ON HERO
  // =========================

menuBackdrop.addEventListener("mouseenter", () => {

    closeMenu(forGames, navGames, gameAngle);

    closeMenu(forMods, navMods, modAngle);

    // closeMenu(forCollections, navCollections, collAngle);

    closeMenu(forMedia, navMedia, medAngle);

    closeMenu(forCommunity, navCommunity, comAngle);

    closeMenu(forSupport, navSupport, supAngle);

    closeMenu(forColor, navColor, colorAngle);

});

  // =========================
  // CLOSE ON MOUSE OUT AND MOUSE LEAVES
  // =========================

function closeAllMenus() {
    closeMenu(forGames, navGames, gameAngle);
    closeMenu(forMods, navMods, modAngle);
    // closeMenu(forCollections, navCollections, collAngle);
    closeMenu(forMedia, navMedia, medAngle);
    closeMenu(forCommunity, navCommunity, comAngle);
    closeMenu(forSupport, navSupport, supAngle);
    closeMenu(forColor, navColor, colorAngle);

    hideBackdrop();
}

document.addEventListener("mouseout", (e) => {

    // Mouse left the browser window
    if (!e.relatedTarget && !e.toElement) {
        closeAllMenus();
    }

});

// for blur effect

function showBackdrop() {
    menuBackdrop.classList.remove("opacity-0", "pointer-events-none");
    menuBackdrop.classList.add("opacity-100");
}

function hideBackdrop() {
    menuBackdrop.classList.remove("opacity-100");
    menuBackdrop.classList.add("opacity-0", "pointer-events-none");
}

menuBackdrop.addEventListener("mouseenter", () => {
    closeAllMenus();
});



// for Changing color theme full website

const html = document.documentElement;

// Set default theme if none exists
if (!localStorage.getItem("theme")) {
    localStorage.setItem("theme", "light");
}

// Apply saved theme
html.setAttribute("data-theme", localStorage.getItem("theme"));

function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
}

document.getElementById("resetBtn").addEventListener("click", () => {
    setTheme("light");
});

document.getElementById("purpleBtn").addEventListener("click", () => {
    setTheme("purple");
});

document.getElementById("whiteBtn").addEventListener("click", () => {
    setTheme("white");
});

document.getElementById("blackBtn").addEventListener("click", () => {
    setTheme("black");
});

document.getElementById("greenBtn").addEventListener("click", () => {
    setTheme("green");
});


// Theme Switcher

// Set default theme if none exists
if (!localStorage.getItem("theme")) {
    localStorage.setItem("theme", "light");
}

// Apply saved theme on page load
html.setAttribute("data-theme", localStorage.getItem("theme"));

function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
}

// Legacy / Default Theme
document.getElementById("rootBTN").addEventListener("click", () => {
    setTheme("light");
});

// Purple Theme
document.getElementById("purpleBTN").addEventListener("click", () => {
    setTheme("purple");
});

// White Theme
document.getElementById("whiteBTN").addEventListener("click", () => {
    setTheme("white");
});

// Black Theme
document.getElementById("blackBTN").addEventListener("click", () => {
    setTheme("black");
});

// Green Theme
document.getElementById("greenBTN").addEventListener("click", () => {
    setTheme("green");
});


// mobile menu click details
let gameDetails = document.getElementById("gameDetails");
let modsDetails = document.getElementById("modsDetails");
// let collectionsDetails = document.getElementById("collectionsDetails");
let mediaDetails = document.getElementById("mediaDetails");
let communityDetails = document.getElementById("communityDetails");
let supportDetails = document.getElementById("supportDetails");
let colorDetails = document.getElementById("colorDetails");

// for All Details
let GameDetailsAll = document.getElementById("GameDetailsAll");
let ModDetailsAll = document.getElementById("ModDetailsAll");
// let CollectionsDetailsAll = document.getElementById("CollectionsDetailsAll");
let MediaDetailsAll = document.getElementById("MediaDetailsAll");
let CommunityDetailsAll = document.getElementById("CommunityDetailsAll");
let SupportDetailsAll = document.getElementById("SupportDetailsAll");
let ColorDetailsAll = document.getElementById("ColorDetailsAll");

// for Back And Close
let backDetails1 = document.getElementById("backDetails1");
let backDetails2 = document.getElementById("backDetails2");
// let backDetails3 = document.getElementById("backDetails3");
let backDetails4 = document.getElementById("backDetails4");
let backDetails5 = document.getElementById("backDetails5");
let backDetails6 = document.getElementById("backDetails6");
let backDetails7 = document.getElementById("backDetails7");
// let closeDetails = document.getElementById("closeDetails");

// Details Item
let gameDetailsItem = document.getElementById("gameDetailsItem");
let modDetailsItem = document.getElementById("modDetailsItem");
// let collectionsDetailsItem = document.getElementById("collectionsDetailsItem");
let mediaDetailsItem = document.getElementById("mediaDetailsItem");
let communityDetailsItem = document.getElementById("communityDetailsItem");
let supportDetailsItem = document.getElementById("supportDetailsItem");
let colorDetailsItem = document.getElementById("colorDetailsItem");

// open all
gameDetails.addEventListener('click', ()=> {
    GameDetailsAll.classList.add("max-w-[100vw]");
    GameDetailsAll.classList.remove("max-w-0");

    setTimeout(() => {
    gameDetailsItem.classList.add("opacity-100");
    gameDetailsItem.classList.remove("opacity-0");
    }, 100); // match your CSS transition duration

    //Scrollbar show
    document.body.style.overflow = "hidden";
});

modsDetails.addEventListener('click', ()=> {
    ModDetailsAll.classList.add("max-w-[100vw]");
    ModDetailsAll.classList.remove("max-w-0");

    setTimeout(() => {
    modDetailsItem.classList.add("opacity-100");
    modDetailsItem.classList.remove("opacity-0");
    }, 100); // match your CSS transition duration

    //Scrollbar show
    document.body.style.overflow = "hidden";
});

// collectionsDetails.addEventListener('click', ()=> {
//     CollectionsDetailsAll.classList.add("max-w-[100vw]");
//     CollectionsDetailsAll.classList.remove("max-w-0");

//     setTimeout(() => {
//     collectionsDetailsItem.classList.add("opacity-100");
//     collectionsDetailsItem.classList.remove("opacity-0");
//     }, 100); // match your CSS transition duration

//     //Scrollbar show
//     document.body.style.overflow = "hidden";
// });

mediaDetails.addEventListener('click', ()=> {
    MediaDetailsAll.classList.add("max-w-[100vw]");
    MediaDetailsAll.classList.remove("max-w-0");

    setTimeout(() => {
    mediaDetailsItem.classList.add("opacity-100");
    mediaDetailsItem.classList.remove("opacity-0");
    }, 100); // match your CSS transition duration

    //Scrollbar show
    document.body.style.overflow = "hidden";
});

communityDetails.addEventListener('click', ()=> {
    CommunityDetailsAll.classList.add("max-w-[100vw]");
    CommunityDetailsAll.classList.remove("max-w-0");

    setTimeout(() => {
    communityDetailsItem.classList.add("opacity-100");
    communityDetailsItem.classList.remove("opacity-0");
    }, 100); // match your CSS transition duration

    //Scrollbar show
    document.body.style.overflow = "hidden";
});

supportDetails.addEventListener('click', ()=> {
    SupportDetailsAll.classList.add("max-w-[100vw]");
    SupportDetailsAll.classList.remove("max-w-0");

    setTimeout(() => {
        supportDetailsItem.classList.remove("opacity-0");
        supportDetailsItem.classList.add("opacity-100");
    }, 100); // match your CSS transition duration

    //Scrollbar show
    document.body.style.overflow = "hidden";
});

colorDetails.addEventListener('click', ()=> {
    ColorDetailsAll.classList.add("max-w-[100vw]");
    ColorDetailsAll.classList.remove("max-w-0");

    setTimeout(() => {
        colorDetailsItem.classList.remove("opacity-0");
        colorDetailsItem.classList.add("opacity-100");
    }, 100); // match your CSS transition duration

    //Scrollbar show
    document.body.style.overflow = "hidden";
});

// back all
backDetails1.addEventListener('click', ()=> {
    GameDetailsAll.classList.remove("max-w-[100vw]");
    GameDetailsAll.classList.add("max-w-0");

    gameDetailsItem.classList.remove("opacity-100");
    gameDetailsItem.classList.add("opacity-0");
});

backDetails2.addEventListener('click', ()=> {
    ModDetailsAll.classList.remove("max-w-[100vw]");
    ModDetailsAll.classList.add("max-w-0");

    modDetailsItem.classList.remove("opacity-100");
    modDetailsItem.classList.add("opacity-0");
});

// backDetails3.addEventListener('click', ()=> {
//     CollectionsDetailsAll.classList.remove("max-w-[100vw]");
//     CollectionsDetailsAll.classList.add("max-w-0");

//     collectionsDetailsItem.classList.remove("opacity-100");
//     collectionsDetailsItem.classList.add("opacity-0");
// });

backDetails4.addEventListener('click', ()=> {
    MediaDetailsAll.classList.remove("max-w-[100vw]");
    MediaDetailsAll.classList.add("max-w-0");

    mediaDetailsItem.classList.remove("opacity-100");
    mediaDetailsItem.classList.add("opacity-0");
});

backDetails5.addEventListener('click', ()=> {
    CommunityDetailsAll.classList.remove("max-w-[100vw]");
    CommunityDetailsAll.classList.add("max-w-0");

    communityDetailsItem.classList.remove("opacity-100");
    communityDetailsItem.classList.add("opacity-0");
});

backDetails6.addEventListener('click', ()=> {
    SupportDetailsAll.classList.remove("max-w-[100vw]");
    SupportDetailsAll.classList.add("max-w-0");

    supportDetailsItem.classList.remove("opacity-100");
    supportDetailsItem.classList.add("opacity-0");
});

backDetails7.addEventListener('click', ()=> {
    ColorDetailsAll.classList.remove("max-w-[100vw]");
    ColorDetailsAll.classList.add("max-w-0");

    colorDetailsItem.classList.remove("opacity-100");
    colorDetailsItem.classList.add("opacity-0");
});


// For search results

let availKey = ['GTA5','GTA SA','GTA SAN ANDREAS','RDR2','RDR','RED DEAD REDEMPTION 2','RED DEAD REDEMPTION','GTA ONLINE','MINECRAFT','MECHA CHAMELEON','GRAND THEFT AUTO V','GTA VICE CITY','NEED FOR SPEED HEAT','SOFTWARE ALL','DEEP KNOWLEDGE'];

let resultBox = document.getElementById("resultBox");
let result1 = document.getElementById("result1");
let list = document.getElementById("list");

input1.onkeyup = function(){
    resultBox.classList.add("block");
    resultBox.classList.remove("hidden");

    let result = [];
    let input = input1.value;
    if(input.length){
        list.classList.add("hidden");
        result = availKey.filter((keyword) => {
            return keyword.toLocaleLowerCase().includes(input.toLocaleLowerCase());
        });
    }
    else{
        list.classList.remove("hidden");
    }
    display(result);
}
function display(result) {
    const content = result.map((item) => {
        const url = pages[item.toLowerCase()] || "#";

        return `
            <a href="${url}">
                <li class="search-item w-85 sm:w-[96vw] lg:w-[97vw] xl:w-[98vw]">
                    ${item}
                </li>
            </a>
        `;
    });

    result1.innerHTML = content.join('');
}

// Open page when Enter key is pressed
const pages = {
    "gta5": "/src/gta.html",
    "grand theft auto v": "/src/gta.html",
    "gta sa": "/src/gtasa.html",
    "gta san andreas": "/src/gtasa.html",
    "rdr2": "/src/rdr2.html",
    "rdr": "/src/rdr.html",
    "red dead redemption 2": "/src/rdr2.html",
    "red dead redemption": "/src/rdr.html",
    "gta online": "/src/gta_online.html",
    "minecraft": "/src/minecraft.html",
    "gta vice city": "/src/gts_vice_city.html",
    "meccha chameleon": "/src/meccha.html",
    "need for speed heat": "/src/nfsheat.html",
    "software all": "/src/software.html",
    "deep knowledge": "/src/deep_knowledge.html"
};

input1.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        const searchText = input1.value.trim().toLowerCase();

        if (pages[searchText]) {
            window.location.href = pages[searchText];
        } else {
            alert("No matching page found!");
        }
    }
});

function goToPage(keyword) {
    const url = pages[keyword.toLowerCase()];

    if (url) {
        window.location.href = url;
    }
}


// scroll to top btn

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.remove("opacity-0", "pointer-events-none");
        scrollTopBtn.classList.add("opacity-100");
    } else {
        scrollTopBtn.classList.remove("opacity-100");
        scrollTopBtn.classList.add("opacity-0", "pointer-events-none");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});