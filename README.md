# ResumeAI

ResumeAI is a full-stack resume analyzer that I built using HTML, CSS, JavaScript, Node.js, Express, MongoDB, and the Gemini API.

Users can create an account, upload a PDF or DOCX resume, and receive an AI-generated ATS report.

![ResumeAI Report](frontend/images/hero.png)

## Why I Built It

I wanted to build a project that combines full-stack development with a practical AI feature. ResumeAI helped me understand authentication, file uploads, text extraction, API integration, and database storage.

## Features

- User registration and login
- Password hashing and JWT authentication
- PDF and DOCX resume upload
- Resume text extraction
- Gemini AI analysis
- ATS score and resume summary
- Strengths and improvement suggestions
- Recommended keywords
- Dashboard statistics
- Saved report history
- Profile page
- Save report as PDF

## Tech Stack

**Frontend:** HTML, CSS, JavaScript  
**Backend:** Node.js and Express.js  
**Database:** MongoDB Atlas and Mongoose  
**Authentication:** JWT and bcrypt  
**AI:** Google Gemini API  
**File handling:** Multer, pdf-parse, and Mammoth

## How It Works

1. The user registers or logs in.
2. The user uploads a PDF or DOCX resume.
3. The backend extracts text from the file.
4. Gemini analyzes the extracted text.
5. The result is saved in MongoDB.
6. The report page displays the ATS score and feedback.

## Run Locally

Install the backend packages:

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the application:

```bash
npm run dev
```

Open:

```text
http://localhost:5000
```

## What I Learned

While building this project, I learned how to:

- Connect a frontend to an Express backend
- Store users and reports in MongoDB
- Protect routes using JWT
- Hash passwords using bcrypt
- Upload and validate files using Multer
- Extract text from PDF and DOCX files
- Integrate an AI API and handle structured results

## Future Improvements

- Email verification
- Forgot-password functionality
- Comparing resumes with job descriptions
- Automated testing

## Author

Hanshika Shaw