import Header from "./components/Header";
import ImageUploadCard from "./components/ImageUploadCard";
import ResultCard from "./components/ResultCard";
import Footer from "./components/Footer";
import "./App.css";
import { useState } from "react";

function App() {

  // State to store AI generated text result
  const [text, setText] = useState("");

  // Callback function to receive data from ImageUploadCard
  const handleText = (e) => {
    console.log("handleText function has been called.", e);
    setText(e);
  };

  return (
    <div className="app-container">

      {/* Header Section */}
      <Header />

      {/* Main Content */}
      <main className="main-content">
        <div className="cards-container">

          {/* Image upload component */}
          <ImageUploadCard handleText={handleText} />

          {/* Result display component */}
          <ResultCard text={text} />

        </div>
      </main>

      {/* Footer Section */}
      <Footer />

    </div>
  );
}

export default App;
