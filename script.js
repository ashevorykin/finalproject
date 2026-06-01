let dark = document.querySelector("#dark-mode");

dark.addEventListener("click", function changecolor() {
  document.querySelector(".main-page").style.backgroundColor = "#181c19";
  document.querySelector(".main-page").style.color = "white";
  document.querySelector(".bg-body-tertiary").style.backgroundColor = "#181c19";
  document.querySelector(".container-fluid").style.backgroundColor = "#323f35";
  document.querySelector(".navbar-brand").style.color = "white";
  document.querySelector(".navbar-nav").style.color = "white";
  document.querySelector(".foot").style.backgroundColor = "#323f35";
  document.querySelector(".footer-text").style.color = "white";
  document.querySelector(".footer-btn").style.color = "white";
  document.querySelector(".credit").style.color = "white";

  
});


numbers = [1,5,6,9,10,43,57,23,2,7,46,50,18,65,32]


let button = document.querySelector("#btn");


button.addEventListener("click", function () {
  let user_choice = document.querySelector("#user_selector").value;

  let output = numbers[user_choice];

  document.querySelector("#outputs").textContent = output;
});