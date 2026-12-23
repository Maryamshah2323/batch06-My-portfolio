myForm = document.getElementById("myForm");

myForm.addEventListener("submit", function(event) {
    event.preventDefault();
});

department = document.getElementById("department");

department.addEventListener("change", function() {
    var selectedDepartment = department.value;
    var result = document.getElementById("result");

    result.innerHTML = selectedDepartment;
});

fName = document.getElementById("fName");

fName.addEventListener("input", function() {
    var textType = document.getElementById("text-type");

    textType.innerHTML = fName.value;
});

// Double Click Event

document.body.addEventListener("dblclick", function() {
    document.body.style.backgroundColor = "pink";
});