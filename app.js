const mainmenu = document.querySelector(".mainMenu");
const openmenu = document.querySelector(".open-menu");
const closemenu = document.querySelector(".close-Menu");


openmenu.addEventListener("click" , show);
closemenu.addEventListener("click" , close);


function show(){
    mainMenu.style.display = "flex";
    mainmenu.style.top = "0";
}
function close(){
    mainMenu.style.top = "-150%";
}
// const test = document.querySelector(".sec-content");
// test.style.backgroundimage ="url('./images/1.jpg')";