
function toggleDetails(button) {
  let card = button.closest(".card");
  card.classList.toggle("active");

  if (card.classList.contains("active")) {
    button.innerText = "Hide Details";
  } else {
    button.innerText = "View Details";
  }
}

function sendMessage(){

    
    let userName =
    document.getElementById("name").value;
    
    localStorage.setItem("userName", userName);

    document.getElementById("result").innerHTML =
    "Your message has been sent successfully, "
    + userName +
    "! We will reply soon";
}




function toggleTheme(){
    document.body.classList.toggle("dark");
}


function toggleTheme(){

    
    document.body.classList.toggle("dark");

    
    if(document.body.classList.contains("dark")){

        
        localStorage.setItem("theme","dark");

    }else{

       
        localStorage.setItem("theme","light");
    }
}

let savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){
    document.body.classList.add("dark");
}








function validateForm(){

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let phone = document.getElementById("phonenum").value;
    let order = document.getElementById("order").value;
    let address = document.getElementById("address").value;

    if(fname === ""){
        alert("First name is required");
        return false;
    }

    if(lname === ""){
        alert("Last name is required");
        return false;
    }

    if(phone === ""){
        alert("Phone number is required");
        return false;
    }

    if(isNaN(phone)){
        alert("Phone number must contain numbers only");
        return false;
    }

    if(order === ""){
        alert("Please enter your order");
        return false;
    }

    if(address === ""){
        alert("Address is required");
        return false;
    }

    return true;
}


    
  