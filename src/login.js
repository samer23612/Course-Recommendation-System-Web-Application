/*
    login.js
    1-31-26

    Java Script file for login.html
    Isaac C.
*/


/* Text entries */
const username = document.getElementById("usrname");
const password = document.getElementById("passwrd");

/* Buttons */
const login_btn = document.getElementById("login-btn");
const register_btn = document.getElementById("reg-btn");

const all_elements_found = username && password && login_btn && register_btn;


/* Initializes events of the buttons */
function initialize_events() {

    login_btn.addEventListener("click", (e) => {
        e.preventDefault(); /* Prevents page from refreshing */
        console.log(`Username :: ${username.value} Password :: ${password.value}`);
    });

    register_btn.addEventListener("click", (e) => {
        e.preventDefault(); /* Prevent page from refreshing */
        console.log("Register Popup");
    });
}



/* Checking to see whether the document found the given elements */
if (all_elements_found) {
    initialize_events(); /* Initialize button scripts if found */
} else {
    console.error("Missing elements:", {
        username: !!username,
        password: !!password,
        login_btn: !!login_btn,
        register_btn: !!register_btn
    });
}

