const authenticate = function(userID, password)
{
    if(userID == "admin" && password == "secret")
    {
        return true;
    } else
    {
        return false;
    };
};

let display = document.querySelector("#display");
let response1 = prompt("Welcome user. What is your username?");
let response2 = prompt("What is your password?");

switch (authenticate(response1, response2))
{
    case true:
        display.innerHTML = "Welcome Admin!";
        console.log("Welcome Admin!\n");
        break;
    case false:
        display.innerHTML = "BAD LOGIN CREDENTIALS";
        console.log("BAD LOGIN CREDENTIALS");
        break;
};