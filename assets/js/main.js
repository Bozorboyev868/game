let tepa1 = document.querySelector(".box1 .top")
let past1 = document.querySelector(".box1 .bottom")
let chap1 = document.querySelector(".box1 .left")
let ong1 = document.querySelector(".box1 .right")
let rasm1 = document.querySelector(".rasm1")


let i = 50;
tepa1.addEventListener("click", function () {
    rasm1.style.bottom =  i++ + "px"
})

past1.addEventListener("click", function () {
    rasm1.style.bottom =  i-- + "px"
})

chap1.addEventListener("click", function () {
    rasm1.style.left =  i-- + "px"
})

ong1.addEventListener("click", function () {
    rasm1.style.left =  i++ + "px"
})