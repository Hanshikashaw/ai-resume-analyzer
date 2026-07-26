const authToken =
    localStorage.getItem("authToken") ||
    sessionStorage.getItem("authToken");

const savedUser =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");



const welcomeMessage =
    document.getElementById("welcomeMessage");

const logoutButton =
    document.getElementById("logoutButton");



function removeLoginInformation() {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");

    sessionStorage.removeItem("authToken");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("resumeReport");
}



if (!authToken || !savedUser) {
    window.location.replace("login.html");
} else {
    try {
        const loggedInUser =
            JSON.parse(savedUser);

        welcomeMessage.textContent =
            `Welcome Back, ${loggedInUser.name} 👋`;
    } catch (error) {
        removeLoginInformation();
        window.location.replace("login.html");
    }
}



logoutButton.addEventListener("click", function () {
    removeLoginInformation();
    window.location.replace("login.html");
});



const resumeInput =
    document.getElementById("resume");

const uploadBox =
    document.getElementById("uploadBox");

const uploadIcon =
    document.getElementById("uploadIcon");

const fileMessage =
    document.getElementById("fileMessage");

const analyzeButton =
    document.getElementById("analyzeButton");


let selectedFile = null;



const allowedFileTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];



const maximumFileSize =
    5 * 1024 * 1024;



function resumeIsValid(file) {
    if (!file) {
        return false;
    }

    if (!allowedFileTypes.includes(file.type)) {
        alert("Please upload only a PDF or DOCX file");
        return false;
    }

    if (file.size > maximumFileSize) {
        alert("Resume must be smaller than 5 MB");
        return false;
    }

    return true;
}


function displaySelectedFile(file) {
    selectedFile = file;

    fileMessage.textContent =
        file.name;

    uploadIcon.className =
        "fa-solid fa-file-circle-check";
}



resumeInput.addEventListener(
    "change",
    function (event) {
        const chosenFile =
            event.target.files[0];

        if (resumeIsValid(chosenFile)) {
            displaySelectedFile(chosenFile);
        } else {
            resumeInput.value = "";
            selectedFile = null;
        }
    }
);



uploadBox.addEventListener(
    "dragover",
    function (event) {
        event.preventDefault();

        uploadBox.style.backgroundColor =
            "#eef2ff";
    }
);



uploadBox.addEventListener(
    "dragleave",
    function () {
        uploadBox.style.backgroundColor =
            "#ffffff";
    }
);



uploadBox.addEventListener(
    "drop",
    function (event) {
        event.preventDefault();

        uploadBox.style.backgroundColor =
            "#ffffff";

        const droppedFile =
            event.dataTransfer.files[0];

        if (resumeIsValid(droppedFile)) {
            displaySelectedFile(droppedFile);
        } else {
            selectedFile = null;
        }
    }
);



analyzeButton.addEventListener(
    "click",
    async function () {
        if (!selectedFile) {
            alert("Please select your resume first");
            return;
        }

        if (!authToken) {
            alert("Please log in first");
            window.location.replace("login.html");
            return;
        }


        
        const formData =
            new FormData();

        formData.append(
            "resume",
            selectedFile
        );


        
        analyzeButton.disabled = true;
        analyzeButton.textContent =
            "Analyzing...";


        try {
            const response = await fetch(
                "/api/resumes/upload",
                {
                    method: "POST",

                    headers: {
                        Authorization:
                            `Bearer ${authToken}`
                    },

                    body: formData
                }
            );

            const result =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    "Resume analysis failed"
                );
            }


           
            sessionStorage.setItem(
                "resumeReport",
                JSON.stringify(result.resume)
            );

            alert(result.message);

            window.location.href =
                "report.html";
        } catch (error) {
            console.error(
                "Resume analysis error:",
                error
            );

            alert(error.message);
        } finally {
            analyzeButton.disabled = false;
            analyzeButton.textContent =
                "Analyze Resume";
        }
    }
);




const resumeCount =
    document.getElementById("resumeCount");

const averageScore =
    document.getElementById("averageScore");

const reportCount =
    document.getElementById("reportCount");

const recentReportsBody =
    document.getElementById("recentReportsBody");



async function loadDashboardReports() {
    try {
        const response = await fetch(
            "/api/resumes",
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
                "Unable to load reports"
            );
        }

        const resumes =
            result.resumes;


        
        resumeCount.textContent =
            resumes.length;

        reportCount.textContent =
            resumes.length;


        
        let totalScore = 0;

        resumes.forEach(function (resume) {
            totalScore +=
                resume.atsScore || 0;
        });

        if (resumes.length > 0) {
            averageScore.textContent =
                Math.round(
                    totalScore / resumes.length
                );
        } else {
            averageScore.textContent = "0";
        }


        
        recentReportsBody.innerHTML = "".innerHTML = "";


        if (resumes.length === 0) {
            const row =
                document.createElement("tr");

            const cell =
                document.createElement("td");

            cell.colSpan = 4;
            cell.textContent =
                "No reports generated yet";

            row.appendChild(cell);
            recentReportsBody.appendChild(row);

            return;
        }


        
        resumes.slice(0, 5).forEach(
            function (resume) {
                const row =
                    document.createElement("tr");

                const fileCell =
                    document.createElement("td");

                const scoreCell =
                    document.createElement("td");

                const dateCell =
                    document.createElement("td");

                const statusCell =
                    document.createElement("td");

                const statusLabel =
                    document.createElement("span");


                fileCell.textContent =
                    resume.originalFileName;

                scoreCell.textContent =
                    resume.atsScore + "%";

                dateCell.textContent =
                    new Date(
                        resume.createdAt
                    ).toLocaleDateString(
                        "en-IN"
                    );

                statusLabel.textContent =
                    "Completed";

                statusLabel.className =
                    "success";

                statusCell.appendChild(
                    statusLabel
                );

                row.appendChild(fileCell);
                row.appendChild(scoreCell);
                row.appendChild(dateCell);
                row.appendChild(statusCell);

                recentReportsBody.appendChild(
                    row
                );
            }
        );
    } catch (error) {
        console.error(
            "Dashboard reports error:",
            error
        );

        recentReportsBody.innerHTML =
            `<tr>
                <td colspan="4">
                    Unable to load reports
                </td>
            </tr>`;
    }
}



loadDashboardReports();




const dashboardMenuButton =
    document.getElementById(
        "dashboardMenuButton"
    );

const reportsMenuButton =
    document.getElementById(
        "reportsMenuButton"
    );

const profileMenuButton =
    document.getElementById(
        "profileMenuButton"
    );

const reportsSection =
    document.getElementById(
        "reportsSection"
    );



dashboardMenuButton.addEventListener(
    "click",
    function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
);




reportsMenuButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "report-history.html";
    }
);



profileMenuButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "profile.html";
    }
);