import { useState } from "react";
import "./ImageUploadCard.css";

function ImageUploadCard({ handleText }) {

  // Stores preview image URL
  const [image, setImage] = useState(null);

  // Stores actual file object
  const [file, setFile] = useState(null);

  // Stores Base64 version of image (optional usage)
  const [imageBase64, setImageBase64] = useState(null);

  // Loading state for API request
  const [loading, setLoading] = useState(false);

  // Handles file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFile(file);

    // Create preview URL
    setImage(URL.createObjectURL(file));

    // Convert image to Base64 format
    const reader = new FileReader();
    reader.onloadend = () => {
      setImageBase64(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Sends image to backend API for AI analysis
  const handleAnalyze = async () => {
    setLoading(true);
    console.log("Analyze button clicked");

    const formData = new FormData();
    formData.append("image", file);

    // API call to backend server
    const response = await fetch("https://ai-story-backend-89dj.onrender.com/gemini", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    console.log("AI response:", data);

    // Send result back to parent component
    handleText(data.gemini);

    setLoading(false);
  };

  return (
    <div className="card">

      <h2>Upload Image</h2>
      <p>Select an image to analyze using AI.</p>

      {/* File input */}
      <input
        type="file"
        className="file-input"
        accept="image/*"
        onChange={handleFileChange}
      />

      {/* Image preview */}
      {image && (
        <div className="preview-box">
          <img src={image} alt="Preview" />
        </div>
      )}

      {/* Analyze button */}
      <button
        className={loading ? "grey-btn" : "primary-btn"}
        disabled={loading}
        onClick={handleAnalyze}
      >
        {loading ? "Analyzing..." : "Analyze Image"}
      </button>

    </div>
  );
}

export default ImageUploadCard;
