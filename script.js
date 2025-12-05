const checkbox = document.querySelector('input[type="checkbox"]');
const textBox = document.getElementsByClassName("textfield");
const removeButton = document.getElementsByTagName("button")[0];
const bottomDiv = document.getElementById("bottombox");


function contentGetter (e) {
  console.log("Event triggat av:", e.target);
  const input = e.target.name; 
  if (input === "content") {
    bottomDiv.innerHTML = e.target.value; 
  }
}


for (let i = 0; i < textBox.length; i++) {
  textBox[i].addEventListener("input", contentGetter);
}

checkbox.addEventListener('change', function (e) {
  const colorClick = textBox[0].value; 
  bottomDiv.style.backgroundColor = colorClick;
});

removeButton.addEventListener("click", function(e) {
    bottomDiv.remove();
});






