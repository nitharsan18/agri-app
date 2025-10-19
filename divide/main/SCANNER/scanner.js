function loadImage(event) {
    const image = document.getElementById('uploadedImage');
    image.src = URL.createObjectURL(event.target.files[0]);
    image.onload = function () {
      URL.revokeObjectURL(image.src);
    }
  }
  
  async function analyzeImage() {
    const image = document.getElementById('uploadedImage');
    const resultDisplay = document.getElementById('result');
  
    if (!image.src) {
      resultDisplay.innerText = "Please upload an image.";
      return;
    }
  
    resultDisplay.innerText = "Analyzing image...";
  
    // Sample code to integrate an API (replace 'YOUR_API_URL' with a real API endpoint)
    try {
      const response = await fetch('YOUR_API_URL', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: image.src })  // Modify this to fit the API requirements
      });
  
      if (!response.ok) {
        throw new Error("Failed to analyze image.");
      }
  
      const data = await response.json();
      resultDisplay.innerText = Result; {data.disease};
    } catch (error) {
      result.innerHTML = `
        <p>Crop Type: Tomato (Example)</p>
        <p>Health Status: calcium deficiency and uneven watering practices</p>
        <p>Suggestions: Regular watering and nutrient-rich soil</p>
    `;
      console.error(error);
    }
  }