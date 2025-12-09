function validateData(){
  var username = document.getElementById("username");
  var email = document.getElementById("email");
  var city = document.getElementById("city");
  var password = document.getElementById("password");
  var confpassword = document.getElementById("confpassword");
  var male = document.getElementById("male");
  var female = document.getElementById("female");
  var unknown = document.getElementById("unknown");
  var agreement = document.getElementById("agreement");

  if(username.value.length < 5){
      alert("Username length must be at least 5 chars!");
  }

  else if(!email.value.endsWith("@gmail.com")){
      alert("Email must ends with @gmail.com")
  }

  else if(city.value.length < 5){
    alert("City lenght must be at least 5 chars!");
}

  else if(!checkAlphaNum(password.value)){
      alert("Password must be alphanumeric!");
  }

  else if(confpassword.value!=password.value){
      alert("Confirm Password must be the same as Password!")
  }

  else if(!male.checked && !female.checked && !unknown.checked){
      alert("Gender must be selected!");
  }
  
  else if(!agreement.checked){
      alert("Agreement must be checked!");
  }
  else{
      alert("Your account successfully registered!");
  }
}

function checkAlphaNum(password){
  var isAlpha = false;
  var isNum = false;

  for(let i = 0; i < password.length; i++){
      if(isNaN(password[i])){
          isAlpha = true;
      }
      else {
          isNum = true;
      }
      if(isAlpha&&isNum){
          return true;
      }
  }
  return false;
}

function togglePasswordVisibility() {
    var password = document.getElementById("password");
    var confpassword = document.getElementById("confpassword");
    var showPassword = document.getElementById("showPassword");
  
    if (showPassword.checked) {
      password.type = "text";
      confpassword.type = "text";
    } else {
      password.type = "password";
      confpassword.type = "password";
    }
  }