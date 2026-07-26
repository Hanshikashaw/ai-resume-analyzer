const LOGIN_API =
   "/api/auth/login";



const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("email");

const passwordInput =
    document.getElementById("password");

const togglePassword =
    document.getElementById("togglePassword");

const rememberMe =
    document.getElementById("rememberMe");

const loginButton =
    document.getElementById("loginButton");




togglePassword.addEventListener("click", function () {
    const passwordIsHidden =
        passwordInput.type === "password";

    if (passwordIsHidden) {
        passwordInput.type = "text";

        
        togglePassword.classList.replace(
            "fa-eye",
            "fa-eye-slash"
        );
    } else {
        passwordInput.type = "password";

        togglePassword.classList.replace(
            "fa-eye-slash",
            "fa-eye"
        );
    }
});




loginForm.addEventListener("submit", async function (event) {
    // Stop the webpage from refreshing
    event.preventDefault();


    

    const email = emailInput.value.trim();
    const password = passwordInput.value;


    
    if (!email || !password) {
        alert("Please fill in all fields");
        return;
    }


    

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";


    try {
        
        const response = await fetch(LOGIN_API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })
        });


        

        const result = await response.json();


        

        if (!response.ok) {
            throw new Error(
                result.message || "Login failed"
            );
        }


        

        localStorage.removeItem("authToken");
        localStorage.removeItem("user");

        sessionStorage.removeItem("authToken");
        sessionStorage.removeItem("user");


       

        const loginStorage = rememberMe.checked
            ? localStorage
            : sessionStorage;


        

        loginStorage.setItem(
            "authToken",
            result.token
        );


       

        loginStorage.setItem(
            "user",
            JSON.stringify(result.user)
        );


        alert(result.message);

        

        window.location.href = "dashboard.html";
    } catch (error) {
        console.error("Login error:", error);

        alert(error.message);
    } finally {
        

        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});