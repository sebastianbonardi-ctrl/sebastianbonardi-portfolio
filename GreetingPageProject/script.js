function enter(){
    var nameBox = document.querySelector("#nameBox").value;
    var infoBox = document.querySelector("#infoBox").value;

    if(nameBox.trim() === "") nameBox = "User";
    if(infoBox.trim() === "") infoBox = "Welcome!";

    var message = "Hello " + nameBox + "!";

    var backgroundSelect = document.querySelector("#background").value;

    document.querySelector("#hello").innerHTML = message;
    document.querySelector("#brief").innerHTML = infoBox;

    var helloEl = document.querySelector("#hello");
    helloEl.classList.remove("fade");
    void helloEl.offsetWidth;
    helloEl.classList.add("fade");

    console.log(backgroundSelect);

   document.body.style.backgroundColor = backgroundSelect;
}

function addTodo(){

    var task = document.querySelector("#todoInput").value;
    
    if(task.trim() === "") return;

    var newItem = document.createElement("li");
    newItem.textContent = task;

    newItem.onclick = function(){
        this.remove();
    }

    document.querySelector("#todoList").appendChild(newItem);

    document.querySelector("#todoInput").value = "";
}

document.addEventListener("DOMContentLoaded", function(){

document.querySelector("#infoBox").addEventListener("input", function(){
    var count = this.value.length;
    document.querySelector("#charCount").innerHTML =
    count + " characters";

});

});