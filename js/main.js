
//-----Crear Elemento y agregar atributo
/*
const parent = document.querySelector(".products")
const newElement = document.createElement("section")
newElement.setAttribute("class","new")
parent.append(newElement)
*/

//------Atributes
// const logo = document.querySelector(".header__img")
// //logo.setAttribute("src", "img/menu.jpg")
// console.log(logo.getAttribute("src"))
// console.log(logo.hasAttribute("src"))
//logo.removeAttribute("src")

// Seleccionar elementos

$(document).ready(function () {

    //$("article").prepend("<em>AFTER</em>")
    //$("article").before("<em>AFTER</em>")
    //$("article").after("<em>AFTER</em>")

    const txtj = $(".txt").text()
    console.log(txtj)
    $(".txt").text("Camisa de manga larga")

    const htmlj = $("h3").html()
    console.log(htmlj)

    //$("h3").html("<i>jQuery</i>")

    $(".promo h3:nth-child(2)").html("<i>Modificado</i>")
    const children = $(".main__section--products article:nth-child(3)").children().eq(1).html("<i><i/>")
    console.log(children)

    const cssj = $(".i__remove").css("width")
    console.log(cssj)
    $(".i__remove").css("width", "30px")
    const attrj = $("img").attr("src",)
    console.log(attrj)
    //$("img").attr("src", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHTwPIRgTpnwnxxAstrL13_OhpYC5orCIc-g&s")
    $(".main__section--products article:nth-child(2)").addClass("promo")
    $(".main__section--products article:nth-child(1)").removeClass("promo")
    $(".promo").append("<span class='tag'><span/>")
    const cart = document.querySelector(".main__section--cart")

    $(".i__img--cart").click(() => {
        $(".main__section--cart").toggleClass("show")
    })
    const valInput = $(".inputName").val()
    console.log(valInput)

    $(".img__menu").click(function () {
        console.log(this)
        $(this).css("background-color", "green")
    })

    $(".section__article").mouseenter(function(){
        $(this).css('opacity', "0.5")
    })
    $(".section__article").mouseleave(function(){
        $(this).css('opacity', "1")
    })
    $(document).scroll(function(){
        console.log("scroll")
    })
    $("input, textarea").focus(function(){
        console.log(this)
        $(this).addClass("newAddLine")
    })
    $("input, textarea").blur(function(){
        $(this).removeClass("newAddLine")
    })
    $(document).keyup(function(event){
        const cart = $(".main__section--cart")
        const carthasShowClass = cart.hasClass('show')
        console.log(event.key)
        if(carthasShowClass && event.key == "Escape"){
            cart.removeClass('show')
        }
    })
    $('.i__menu').click(function(){
        $('.modal').fadeToggle()
    })
    $(".btn__form").click(function(){
        $("form").slideDown()
    })
    $(".btn__hide").click(function(){
        $("form").slideUp()
    })
    $(".img__logo").click(function (){
        $(".modal").fadeIn(200, function (){
            console.log("aparecio el modal")
        })
    })
    $('.toggle__button').click(function(){
        $("form").slideToggle()
    })
    $(".close__modal").click(function (){
        $(this).parent().fadeOut(300)

    })
    $(document).keyup(function(event){
        const hidModal = $(".modal").is(':visible')
        if(hidModal && event.key == "Escape"){
            $(".modal").fadeOut(300)
        }
    })
    $('.tag').click(function(){
        $('.img__logo').animate({
            width:'5px'
        })
    })
})






//------ CSS Clases

const parent2 = document.querySelector(".main__section--products")
const parent3 = parent2.firstElementChild
const price = parent3.lastElementChild

price.classList.add("red")
//price.classList.remove("red")
price.classList.replace("red", "blue")
console.log(price)

//-----modeificar texto
const button = document.getElementsByTagName("button")
console.log(button[0].innerText)

button[0].innerText = "BUY"

//------ modificar style
//button[0].style.backgroundColor = "gray"

//-------Eventos
const elemButton = button[0]
elemButton.addEventListener("click", () => {
    elemButton.classList.toggle("isActivated")
})
const iconRemove = document.querySelectorAll(".i__remove")
console.log(iconRemove)
iconRemove.forEach((elem) => {
    elem.addEventListener(("click"), () => {
        const elementParent = elem.parentElement.parentElement
        elementParent.remove()
    })
})

//******* */

