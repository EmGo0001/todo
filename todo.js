const inputBox = document.getElementById("input_box")
const listContainer = document.getElementById("list_container")
const dateInput = document.getElementById("date_input");
const timeInput = document.getElementById("time_input");
const clearBtn = document.getElementById("clear_all");
const dateOption = document.getElementById("date");
const timeOption = document.getElementById("time");


// Hvis input box er tom '' kommer der en alert hvor der står at man skal skrive noget
function addTask(){
    if(inputBox.value === ''){
        alert("You have to write a task before adding!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span")
        span.classList.add("delete");
        span.innerHTML ="\u00d7";
        if(dateOption !== ""){
            const date = document.createElement("span");
            date.classList.add("option_text");
            date.textContent = dateOption.value;
            li.appendChild(date);
        }
        if(timeOption.value =! ""){
            const time = document.createElement("span");
            time.classList.add("option_text");
            time.innerHTML = `Kl. ${timeOption.value}`;
            li.appendChild(time);
        }
        li.appendChild(span);
        console.log(timeOption.value);
        console.log(dateOption);
    }
    inputBox.value = "";
    dateOption.value = "";
    timeOption.value = "";
    saveData();
    toggleClearButton();
}

listContainer.addEventListener("click", function (e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");

        if(e.target.classList.contains("checked")){
            listContainer.appendChild(e.target); // flyt til bunden
        } else {
            listContainer.insertBefore(e.target, listContainer.firstChild); // flyt til toppen igen
        }

        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
        toggleClearButton();
    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();
toggleClearButton();


inputBox.addEventListener("keydown", e => {
    if (e.key === "Enter") addTask();
});

clearBtn.addEventListener("click", function(){
    if(confirm("Are you sure you want to delete all tasks?")){
        listContainer.innerHTML = "";
        localStorage.removeItem("data");
        toggleClearButton();
    }
});

function toggleClearButton(){
    if(listContainer.children.length === 0){
        clearBtn.style.display = "none";
    } else {
        clearBtn.style.display = "block";
    }
}