document.getElementById('add-review').addEventListener('click',function(){
  const inputField = document.getElementById('input field');
   const inputText = inputField.value;
    
if(inputText.length < 10){
     return alert("please add text");
}
   

const div = document.createElement('div');
div.classList.add("review");

 const p = document.createElement("p");
 p.innerText = inputText;

 div.appendChild(p)

 document.getElementById('reviews').appendChild(div)
 inputField.value = ""

})