const express = require("express");
const multer = require("multer");
const path = require("path");

const Resume = require("../models/Resume");
const protectRoute = require("../middleware/authMiddleware");
const extractResumeText = require("../utils/extractResumeText");
const analyzeResume = require("../utils/analyzeResume");

const router = express.Router();



const storage = multer.diskStorage({
    destination: function (req, file, callback) {
        const uploadFolder = path.join(
            __dirname,
            "../uploads"
        );

        callback(null, uploadFolder);
    },

    filename: function (req, file, callback) {
        const uniqueFileName =
            Date.now() + "-" + file.originalname;

        callback(null, uniqueFileName);
    }
});



const fileFilter = function (req, file, callback) {
    const allowedFileTypes = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (allowedFileTypes.includes(file.mimetype)) {
        callback(null, true);
    } else {
        callback(
            new Error("Only PDF and DOCX files are allowed"),
            false
        );
    }
};



const upload = multer({
    storage: storage,
    fileFilter: fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }
});



router.post(
    "/upload",
    protectRoute,
    upload.single("resume"),

    async function (req, res) {
        try {
            
            if (!req.file) {
                return res.status(400).json({
                    message: "Please select a resume"
                });
            }

            
            const extractedText = await extractResumeText(
                req.file.path,
                req.file.mimetype
            );

            if (!extractedText || extractedText.trim() === "") {
                return res.status(400).json({
                    message:
                        "No readable text was found in the resume"
                });
            }

            
            const analysisResult = await analyzeResume(
                extractedText
            );

            
            const resume = await Resume.create({
                user: req.userId,

                originalFileName:
                    req.file.originalname,

                savedFileName:
                    req.file.filename,

                fileType:
                    req.file.mimetype,

                filePath:
                    `uploads/${req.file.filename}`,

                extractedText:
                    extractedText,

                atsScore:
                    analysisResult.atsScore,

                summary:
                    analysisResult.summary,

                strengths:
                    analysisResult.strengths,

                improvements:
                    analysisResult.improvements,

                missingKeywords:
                    analysisResult.missingKeywords,

                status: "analyzed"
            });

            
            res.status(201).json({
                message:
                    "Resume analyzed successfully",

                resume: {
                    id: resume._id,

                    originalFileName:
                        resume.originalFileName,

                    atsScore:
                        resume.atsScore,

                    summary:
                        resume.summary,

                    strengths:
                        resume.strengths,

                    improvements:
                        resume.improvements,

                    missingKeywords:
                        resume.missingKeywords,

                    createdAt:
                        resume.createdAt
                }
            });
        } catch (error) {
            console.error(
                "Resume Analysis Error:",
                error.message
            );

            res.status(500).json({
                message:
                    "Unable to analyze the resume. Check the backend terminal."
            });
        }
    }
);

router.get(
    "/",
    protectRoute,

    async function (req, res) {
        try {
            const resumes = await Resume.find({
                user: req.userId,
                status: "analyzed"
            })
                .select(
    "originalFileName atsScore summary strengths improvements missingKeywords status createdAt"
)
                .sort({
                    createdAt: -1
                });

            res.status(200).json({
                resumes: resumes
            });
        } catch (error) {
            console.error(
                "Reports Error:",
                error.message
            );

            res.status(500).json({
                message: "Unable to load reports"
            });
        }
    }
);
module.exports = router;