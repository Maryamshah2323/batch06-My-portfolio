myForm = document.getElementById('myForm');

myForm.addEventListener('submit', function(event){

    event.preventDefault();

    firstName = document.getElementById('fName').value;
    lastName = document.getElementById('lName').value;
    email = document.getElementById('email').value;
    phone = document.getElementById('phone').value;
    dob = document.getElementById('dob').value;
    city = document.getElementById('city').value;
    country = document.getElementById('country').value;
   

    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
    console.log("Email:", email);
    console.log("Phone:", phone);
    console.log("Date of Birth:", dob);
    console.log("City:", city);
    console.log("Country:", country);
    

});