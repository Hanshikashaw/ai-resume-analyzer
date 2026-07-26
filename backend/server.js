const dns = require("dns");
const path = require("path");
const fs = require("fs");

dns.setServers([
    "8.8.8.8",
    "1.1.1.1"
]);

const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB =
    require("./config/db");

const authRoutes =
    require("./routes/authRoutes");

const resumeRoutes =
    require("./routes/resumeRoutes");


const app = express();



app.use(cors());



app.use(express.json());



const uploadFolder = path.join(
    __dirname,
    "uploads"
);

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(
        uploadFolder,
        {
            recursive: true
        }
    );
}



app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/resumes",
    resumeRoutes
);



app.get(
    "/api/health",
    function (req, res) {
        res.status(200).json({
            message: "ResumeAI API is running"
        });
    }
);



const frontendFolder = path.join(
    __dirname,
    "../frontend"
);



app.use(
    express.static(frontendFolder)
);



app.get(
    "/",
    function (req, res) {
        res.sendFile(
            path.join(
                frontendFolder,
                "index.html"
            )
        );
    }
);


const PORT =
    process.env.PORT || 5000;



const startServer = async function () {
    try {
        await connectDB();

        app.listen(
            PORT,
            function () {
                console.log(
                    `Server running on port ${PORT}`
                );
            }
        );
    } catch (error) {
        console.error(
            "Server could not start:",
            error.message
        );

        process.exit(1);
    }
};


startServer();