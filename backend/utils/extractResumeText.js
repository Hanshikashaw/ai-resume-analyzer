const fs = require("fs/promises");
const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");




async function extractPdfText(filePath) {
    

    const fileBuffer =
        await fs.readFile(filePath);

    

    const parser = new PDFParse({
        data: fileBuffer
    });

    try {
        

        const result =
            await parser.getText();

        return result.text.trim();
    } finally {
        

        await parser.destroy();
    }
}




async function extractDocxText(filePath) {
    const result =
        await mammoth.extractRawText({
            path: filePath
        });

    return result.value.trim();
}




async function extractResumeText(
    filePath,
    fileType
) {
    if (fileType === "application/pdf") {
        return extractPdfText(filePath);
    }

    if (
        fileType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
        return extractDocxText(filePath);
    }

    throw new Error("Unsupported resume file type");
}


module.exports = extractResumeText;