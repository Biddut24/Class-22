//  Red
function makeRed() {
  document.body.style.backgroundColor = "red";
}

// green
const greenButton = document.getElementById("green-Button");
greenButton.onclick = makegreen;

function makegreen() {
  document.body.style.backgroundColor = "green";
}

//   yellow
const yellowButton = document.getElementById("yellow-Button");
yellowButton.onclick = function makeyellow() {
  document.body.style.backgroundColor = "yellow";
};

// sky blue
const skyBlueButton = document.getElementById("sky-blue");
skyBlueButton.onclick = function () {
  document.body.style.backgroundColor = "skyBlue";
};

// gray
const grayButton = document.getElementById("gray");
grayButton.addEventListener('click',function (){
   document.body.style.backgroundColor = 'gray'
})

// Orange

document.getElementById('Orange').addEventListener('click',function(){
  document.body.style.backgroundColor = 'orange'
})