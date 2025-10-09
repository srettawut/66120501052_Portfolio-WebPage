let regUser="";
let regPass="";

window.onload = pageLoad;
function pageLoad(){
    let form = document.getElementById("myRegister");
    form.onsubmit = validateForm;
}

function validateForm(event) {
    //event.preventDefault();

    let form = document.forms["myRegister"];
    let fname = form["firstname"].value;
    let lname = form["lastname"].value;
    let genderEl = form.querySelector('input[name="gender"]:checked');
    let gender;
    if (genderEl){
        gender=genderEl.value;
    }
    else{
        gender="";
    }
    let bday = form["bday"].value;
    let email = form["email"].value;
    let username = form["username"].value;
    let password = form["password"].value;
    let repass = form["repass"].value;

    if(fname==="" || lname==="" || gender==="" || bday==="" ||
       email==="" || username==="" || password==="" || repass==="") {
        document.getElementById("errormsg").innerText = "Please fill in every box";
        return false;    
    }

    if (password !== repass){
        document.getElementById("errormsg").innerText ="Passwords do not match";
        return false;
    }

    regUser=username;
    regPass=password;

    alert("Register Successful!");
  
}
