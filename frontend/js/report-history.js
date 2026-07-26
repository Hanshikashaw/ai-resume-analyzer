const authToken =
    localStorage.getItem("authToken") ||
    sessionStorage.getItem("authToken");



if (!authToken) {
    window.location.replace("login.html");
}



const dashboardButton =
    document.getElementById("dashboardButton");

const profileButton =
    document.getElementById("profileButton");

const logoutButton =
    document.getElementById("logoutButton");

const allReportsBody =
    document.getElementById("allReportsBody");



dashboardButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "dashboard.html";
    }
);



profileButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "profile.html";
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



function openReport(resume) {
    sessionStorage.setItem(
        "resumeReport",
        JSON.stringify(resume)
    );

    window.location.href =
        "report.html";
}



async function loadReportHistory() {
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
                "Unable to load report history"
            );
        }

        const resumes =
            result.resumes;

        allReportsBody.innerHTML = "";


        
        if (resumes.length === 0) {
            const row =
                document.createElement("tr");

            const cell =
                document.createElement("td");

            cell.colSpan = 5;

            cell.textContent =
                "No reports generated yet";

            row.appendChild(cell);
            allReportsBody.appendChild(row);

            return;
        }


        
        resumes.forEach(function (resume) {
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

            const actionCell =
                document.createElement("td");

            const statusLabel =
                document.createElement("span");

            const viewButton =
                document.createElement("button");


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

            viewButton.textContent =
                "View Report";

            viewButton.className =
                "view-report-btn";


            viewButton.addEventListener(
                "click",
                function () {
                    openReport(resume);
                }
            );


            statusCell.appendChild(
                statusLabel
            );

            actionCell.appendChild(
                viewButton
            );

            row.appendChild(fileCell);
            row.appendChild(scoreCell);
            row.appendChild(dateCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);

            allReportsBody.appendChild(
                row
            );
        });
    } catch (error) {
        console.error(
            "Report history error:",
            error
        );

        allReportsBody.innerHTML =
            `<tr>
                <td colspan="5">
                    Unable to load report history
                </td>
            </tr>`;
    }
}



loadReportHistory();