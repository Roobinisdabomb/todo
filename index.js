const addTaskButton = document.getElementById('addTaskButton');
const tasksDiv = document.getElementById('tasks');

addTaskButton.addEventListener('click', function() {
    console.log("clicked");
    const newInput = document.createElement("input")
    newInput.type = 'text';
    const submitBtn = document.createElement('button');
    submitBtn.textContent = 'submit';
    tasksDiv.append(newInput);
    tasksDiv.append(submitBtn);
    
    submitBtn.addEventListener('click', function() {
    const text = document.createElement("p");
    text.textContent = newInput.value;
    newInput.remove();
    submitBtn.remove();
    tasksDiv.append(text);
})
})

