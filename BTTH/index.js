let tasks = [
    "Quét nhà",
    "Giặt quần áo"
];
function renderList(){

    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(function(task){
        let li = document.createElement("li");
        li.textContent = task;
        list.appendChild(li);
    });

}
function addTask(){

    let input = document.getElementById("taskInput");
    let taskName = input.value.trim();
    if(taskName === ""){
        alert("Vui lòng nhập tên công việc!");
        return;
    }
    if(tasks.includes(taskName)){
        alert("Công việc đã tồn tại!");
        return;
    }
    tasks.push(taskName);
    renderList();
    input.value = "";
}
renderList();