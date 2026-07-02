🤖 AI Image Analyzer

AI Image Analyzer is a React-based web application that allows users to upload images and receive intelligent, human-like descriptions using Gemini AI in real time.

✨ Features

🖼️ Upload image with instant preview

🤖 AI-powered image analysis using Gemini

⚡ Real-time result rendering

⏳ Loading state handling for better UX

📱 Responsive and clean UI design

🛠Tech Stack

React.js

JavaScript (ES6)

CSS

Gemini AI API

Node.js Backend

Fetch API

🔄 Application Flow
User Uploads Image
        ↓
Frontend sends image to backend
        ↓
Backend processes image using Gemini AI
        ↓
AI response returned to frontend
        ↓
Result displayed to user

📁 Project Structure
src/
 ├── components/
 │    ├── Header.jsx
 │    ├── ImageUploadCard.jsx
 │    ├── ResultCard.jsx
 │    └── Footer.jsx
 ├── App.jsx
 └── App.css

🌐 API Endpoint

POST Request

http://localhost:3001/gemini


Response Format

{
  "gemini": "AI generated image description"
}

▶️ How to Run the Project
1️⃣ Install dependencies
npm install

2️⃣ Start frontend
npm start

3️⃣ Start backend server separately