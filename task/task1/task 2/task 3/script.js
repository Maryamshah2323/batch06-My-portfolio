let grades = [];

let gradeInput = document.getElementById('gradeInput');
let addBtn = document.getElementById('addBtn');
let gradesList = document.getElementById('gradesList');

let countText = document.getElementById('count');
let sumText = document.getElementById('sum');
let averageText = document.getElementById('average');

addBtn.addEventListener('click', function() {

    let grade = parseFloat(gradeInput.value);

    // Check grade
    if (isNaN(grade) || grade < 0 || grade > 5) {
        alert("Please enter grade between 0 and 5");
        return;
    }

    // Add grade in array
    grades.push(grade);

    // Display grades
    gradesList.innerHTML = "";

    for (let i = 0; i < grades.length; i++) {
        gradesList.innerHTML +=
        '<span class="grade-item">' + grades[i] + '</span>';
    }

    // Calculate sum
    let sum = 0;

    for (let i = 0; i < grades.length; i++) {
        sum = sum + grades[i];
    }

    // Calculate average
    let average = sum / grades.length;

    // Update summary
    countText.innerText = grades.length;
    sumText.innerText = sum.toFixed(1);
    averageText.innerText = average.toFixed(2);

    // Clear input
    gradeInput.value = '';

});
