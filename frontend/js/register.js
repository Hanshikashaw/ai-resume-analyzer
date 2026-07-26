const REGISTER_API =
    "/api/auth/register";

const registerForm =
    document.getElementById("registerForm");

const fullNameInput =
    document.getElementById("fullName");

const emailInput =
    document.getElementById("email");

const passwordInput =
    document.getElementById("password");

const confirmPasswordInput =
    document.getElementById("confirmPassword");

const registerButton =
    document.getElementById("registerButton");



const passwordEye =
    document.getElementById("togglePassword");

const confirmPasswordEye =
    document.getElementById("toggleConfirmPassword");




function changePasswordVisibility(input, eyeIcon) {
    const passwordIsHidden = input.type === "password";

    if (passwordIsHidden) {
        
        input.type = "text";

        
        eyeIcon.classList.replace(
            "fa-eye",
            "fa-eye-slash"
        );
    } else {
        
        input.type = "password";

        
        eyeIcon.classList.replace(
            "fa-eye-slash",
            "fa-eye"
        );
    }
}




passwordEye.addEventListener("click", function () {
    changePasswordVisibility(
        passwordInput,
        passwordEye
    );
});




confirmPasswordEye.addEventListener("click", function () {
    changePasswordVisibility(
        confirmPasswordInput,
        confirmPasswordEye
    );
});




registerForm.addEventListener("submit", async function (event) {
    
    event.preventDefault();


    

    const name = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;


    

    if (!name || !email || !password || !confirmPassword) {
        alert("Please fill in all fields");
        return;
    }


    

    if (password.length < 6) {
        alert("Password must contain at least 6 characters");
        return;
    }


    
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }


    
    registerButton.disabled = true;
    registerButton.textContent = "Creating account...";


    try {
        
        const response = await fetch(REGISTER_API, {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });


         const result = await response.json();


        
        if (!response.ok) {
            throw new Error(
                result.message || "Registration failed"
            );
        }


        alert(result.message);

        
        window.location.href = "login.html";
    } catch (error) {
        

        console.error("Registration error:", error);

        alert(error.message);
    } finally {
         

        registerButton.disabled = false;
        registerButton.textContent = "Create Account";
    }
});