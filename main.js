function addTask() {
    let input = document.getElementById("taskInput");
    let text = input.value;
  
    if (text != "") {
      let li = document.createElement("li");
  
      let span = document.createElement("span");
      span.innerText = text;
  
      let delBtn = document.createElement("button");
      delBtn.innerText = "O‘chirish";
      delBtn.onclick = function(e) {
        e.stopPropagation();
        li.remove();
        updateCounter();
      };
  
      li.appendChild(span);
      li.appendChild(delBtn);
      document.getElementById("taskList").appendChild(li);
  
      input.value = "";
      updateCounter();
    }
  }
  
  function markDone(event) {
    if (event.target.tagName == "SPAN") {
      let li = event.target.parentElement;
      li.classList.toggle("done");
      updateCounter();
    }
  }
  
  function filterTasks(turi) {
    let items = document.querySelectorAll("#taskList li");
  
    for (let i = 0; i < items.length; i++) {
      let li = items[i];
      let bajarilgan = li.classList.contains("done");
  
      if (turi == "all") {
        li.style.display = "flex";
      }
  
      if (turi == "done") {
        if (bajarilgan) {
          li.style.display = "flex";
        } else {
          li.style.display = "none";
        }
      }
  
      if (turi == "undone") {
        if (!bajarilgan) {
          li.style.display = "flex";
        } else {
          li.style.display = "none";
        }
      }
    }
  }
  
  function updateCounter() {
    let hammasi = document.querySelectorAll("#taskList li").length;
    let bajarilganlar = document.querySelectorAll("#taskList li.done").length;
    let qolgan = hammasi - bajarilganlar;
  
    document.getElementById("counter").innerText = 
      "Bajarilgan: " + bajarilganlar + " / Bajarilmagan: " + qolgan;
  }
  