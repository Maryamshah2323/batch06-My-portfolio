myForm = document.getElementById('myForm');

myForm.addEventListener('submit', function(event){

myForm.addEventListener('dblclick', function(){

    document.body.style.backgroundColor = 'red';

});
    box=document.getElementById('box');
   
    box.addEventListener("mouseover", function () {
  box.innerHTML = "Mouse is over me!";
});

// Let box listen for mouseout
box.addEventListener("mouseout", function () {
  box.innerHTML = "Mouse is out!";
});

    event.preventDefault();

    firstName = document.getElementById('fName').value;
    lastName = document.getElementById('lName').value;
    email = document.getElementById('email').value;
    phone = document.getElementById('phone').value;
    dob = document.getElementById('dob').value;
    city = document.getElementById('city').value;
    country = document.getElementById('country').value;
    department=document.getElementById('department').value;

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Date of Birth:", dob);
    console.log("City:", city);
    console.log("Country:", country);
    console.log("department:", department);
    
    

});