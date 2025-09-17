const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const captureBtn = document.getElementById("capture-btn");
const uploadBtn = document.getElementById("upload-btn");
const recaptureBtn = document.getElementById("recapture-btn");

// Start webcam
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(error => {
    console.error("Webcam access denied or not available:", error);
  });

// Capture image
captureBtn.addEventListener("click", () => {
  const context = canvas.getContext("2d");

  // Set canvas size to match video dimensions for a perfect fit
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Apply mirror effect (scaleX(-1)) to capture the image
  context.translate(canvas.width, 0);
  context.scale(-1, 1);

  // Draw mirrored image from video onto canvas
  context.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Show captured image and hide video
  canvas.style.display = "block";
  video.style.display = "none";
  captureBtn.classList.add("d-none");
  recaptureBtn.classList.remove("d-none");
});

// Upload image
uploadBtn.addEventListener("change", (event) => {
  const file = event.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const context = canvas.getContext("2d");

        // Set canvas size to match uploaded image
        canvas.width = img.width;
        canvas.height = img.height;




       

        // Apply object-fit styling via CSS
        canvas.style.objectFit = 'contain';





        // Apply mirror effect (scaleX(-1)) to uploaded image
        // context.translate(canvas.width, 0);
        // context.scale(-1, 1);

        // Draw mirrored image on canvas
        context.drawImage(img, 0, 0);









        // Show uploaded image in canvas and hide video
        canvas.style.display = "block";
        video.style.display = "none";
        captureBtn.classList.add("d-none");
        recaptureBtn.classList.remove("d-none");
      };
      img.src = e.target.result;
    };

    reader.readAsDataURL(file);
  }
});

// Recapture image
recaptureBtn.addEventListener("click", () => {
  // Reset to initial state
  canvas.style.display = "none";
  video.style.display = "block";
  recaptureBtn.classList.add("d-none");
  captureBtn.classList.remove("d-none");
  
});
