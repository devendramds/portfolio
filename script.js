function validateForm(event){
  event.preventDefault(); // stop normal submission

  const name   = document.getElementById("name");
  const email  = document.getElementById("email");
  const phone  = document.getElementById("phone");
  const msg    = document.getElementById("message");
  const errorBox = document.getElementById("errorBox");

  errorBox.textContent = "";

  if(name.value.trim().length < 2){
    errorBox.textContent = "Please enter your full name.";
    name.focus();
    return false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email.value.trim())){
    errorBox.textContent = "Please enter a valid email address.";
    email.focus();
    return false;
  }

  const phonePattern = /^[0-9]{10}$/;
  if(!phonePattern.test(phone.value.trim())){
    errorBox.textContent = "Phone number must be 10 digits.";
    phone.focus();
    return false;
  }

  if(msg.value.trim().length < 10){
    errorBox.textContent = "Message must be at least 10 characters.";
    msg.focus();
    return false;
  }

  alert("Thank you! This is a demo submission only.");
  return true;
}

// attach handler only on contact page
document.addEventListener("DOMContentLoaded", function(){
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", validateForm);
  }
});