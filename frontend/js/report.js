const authToken =
    localStorage.getItem("authToken") ||
    sessionStorage.getItem("authToken");



const savedReport =
    sessionStorage.getItem("resumeReport");



if (!authToken) {
    window.location.replace("login.html");
}



if (!savedReport) {
    alert("Please analyze a resume first");

    window.location.replace("dashboard.html");
}



const dashboardButton =
    document.getElementById("dashboardButton");
    const profileButton =
    document.getElementById("profileButton");

const logoutButton =
    document.getElementById("logoutButton");

const downloadButton =
    document.getElementById("downloadButton");

const reportFileName =
    document.getElementById("reportFileName");

const atsScore =
    document.getElementById("atsScore");

const scoreMessage =
    document.getElementById("scoreMessage");

const resumeSummary =
    document.getElementById("resumeSummary");

const strengthList =
    document.getElementById("strengthList");

const improvementList =
    document.getElementById("improvementList");

const keywordContainer =
    document.getElementById("keywordContainer");
    const historyButton =
    document.getElementById("historyButton");



dashboardButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "dashboard.html";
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



downloadButton.addEventListener(
    "click",
    function () {
        window.print();
    }
);



function displayList(listElement, items) {
    listElement.innerHTML = "";

    if (!items || items.length === 0) {
        const listItem =
            document.createElement("li");

        listItem.textContent =
            "No information available";

        listElement.appendChild(listItem);

        return;
    }

    items.forEach(function (item) {
        const listItem =
            document.createElement("li");

        listItem.textContent =
            item;

        listElement.appendChild(listItem);
    });
}



function displayKeywords(keywords) {
    keywordContainer.innerHTML = "";

    if (!keywords || keywords.length === 0) {
        const keyword =
            document.createElement("span");

        keyword.textContent =
            "No missing keywords found";

        keywordContainer.appendChild(keyword);

        return;
    }

    keywords.forEach(function (item) {
        const keyword =
            document.createElement("span");

        keyword.textContent =
            item;

        keywordContainer.appendChild(keyword);
    });
}



function getScoreMessage(score) {
    if (score >= 80) {
        return "Your resume has a strong ATS score.";
    }

    if (score >= 60) {
        return "Your resume is good but can be improved.";
    }

    return "Your resume needs improvement for better ATS results.";
}



function displayReport() {
    try {
        const report =
            JSON.parse(savedReport);

        const score =
            Number(report.atsScore) || 0;

        reportFileName.textContent =
            `Analysis for ${report.originalFileName}`;

        atsScore.textContent =
            score + "%";

        scoreMessage.textContent =
            getScoreMessage(score);

        resumeSummary.textContent =
            report.summary;

        displayList(
            strengthList,
            report.strengths
        );

        displayList(
            improvementList,
            report.improvements
        );

        displayKeywords(
            report.missingKeywords
        );
    } catch (error) {
        console.error(
            "Report display error:",
            error
        );

        alert("Unable to display the report");

        window.location.replace(
            "dashboard.html"
        );
    }
}



if (authToken && savedReport) {
    displayReport();
}


profileButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "profile.html";
    }
);


historyButton.addEventListener(
    "click",
    function () {
        window.location.href =
            "report-history.html";
    }
);