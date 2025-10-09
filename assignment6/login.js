window.onload = function() {
    document.getElementById("myLogin").onsubmit = checkLogin;
}

// function getQueryParam(param) {
//     let params = new URLSearchParams(window.location.search);
//     return params.get(param);
// }

// let checkUser = getQueryParam("username");
// let checkPass = getQueryParam("password");
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const checkUser = urlParams.get("username");
const checkPass = urlParams.get("password"); 

function checkLogin(){
	let username = document.getElementById("username").value;
	let password = document.forms["myLogin"]["password"].value;

	if (username === checkUser && password === checkPass){
		alert("Successfully Logged in");
		return true;
	}
	else{
		alert ("Incorrect Username or Password");
		return false;
	}
}


			