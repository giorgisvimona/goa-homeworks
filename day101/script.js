const form = document.getElementById("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;

    if (usernameValue.length < 3) {
        alert("in username there must be at least 3 letters!");
        return;
    }
    if (!emailValue.includes("@")) {
        alert("email must contain '@'!");
        return;
    }
    if (passwordValue.length < 8) {
        alert("password must contain at least 8 characters!");
        return;
    }
    if (phoneNumberValue === "") {
        alert("phone number must not be empty!");
        return;
    }
    console.log("form submitted");
})