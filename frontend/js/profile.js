const authToken =
    localStorage.getItem("authToken") ||
    sessionStorage.getItem("authToken");

if (!authToken) {
    window.location.replace("login.html");
}


const dashboardButton =
    document.getElementById("dashboardButton");

const reportsButton =
    document.getElementById("reportsButton");

const logoutButton =
    document.getElementById("logoutButton");

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const memberSince =
    document.getElementById("memberSince");


dashboardButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "dashboard.html";
    }
);




reportsButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "report-history.html";
    }
);



logoutButton.addEventListener(
    "click",
    function () {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");

        sessionStorage.removeItem("authToken");
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("resumeReport");

        window.location.replace("login.html");
    }
);



async function loadProfile() {
    try {
        const response = await fetch(
            "/api/auth/profile",
            {
                method: "GET",

                headers: {
                    Authorization:
                        `Bearer ${authToken}`
                }
            }
        );

        const result =
            await response.json();

        if (!response.ok) {
            throw new Error(
                result.message ||
                "Unable to load profile"
            );
        }

        const user =
            result.user;

        profileName.textContent =
            user.name;

        profileEmail.textContent =
            user.email;

        memberSince.textContent =
            new Date(
                user.createdAt
            ).toLocaleDateString(
                "en-IN",
                {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );
    } catch (error) {
        console.error(
            "Profile error:",
            error
        );

        alert(error.message);
    }
}

loadProfile();