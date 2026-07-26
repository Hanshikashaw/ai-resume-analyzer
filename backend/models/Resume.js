const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
    {
        
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        
        originalFileName: {
            type: String,
            required: true
        },

        savedFileName: {
            type: String,
            required: true
        },

        fileType: {
            type: String,
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        
        extractedText: {
            type: String,
            default: ""
        },

        
        atsScore: {
            type: Number,
            min: 0,
            max: 100,
            default: null
        },

        summary: {
            type: String,
            default: ""
        },

        strengths: {
            type: [String],
            default: []
        },

        improvements: {
            type: [String],
            default: []
        },

        missingKeywords: {
            type: [String],
            default: []
        },

        status: {
            type: String,
            enum: ["uploaded", "analyzed", "failed"],
            default: "uploaded"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Resume", resumeSchema);