const preview = document.getElementById("preview");
const recorded = document.getElementById("recorded");
const startRecordButton = document.getElementById("start-record");
const stopRecordButton = document.getElementById("stop-record");
const downloadVideoButton = document.getElementById("download-video");
const resetPreviewButton = document.getElementById("reset-preview");
const resetRecordedButton = document.getElementById("reset-recorded");
const uploadVideoInput = document.getElementById("upload-video");

let mediaRecorder;
let recordedChunks = [];

// Access webcam and display live feed in the preview video element
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
    .then((stream) => {
        preview.srcObject = stream;








       // Apply a zoom-out effect (scaling down the video) and mirror the image horizontally
       preview.style.transform = "scale(1)"; // Adjust the scale value to zoom out (less than 1 for zoom-out)
       preview.style.transformOrigin = "center"; // Optional: set the zoom center to the middle
       preview.style.transform += " rotateY(180deg)";






        // Prepare MediaRecorder to capture the stream
        mediaRecorder = new MediaRecorder(stream);

        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                recordedChunks.push(event.data);
            }
        };

        mediaRecorder.onstop = () => {
            const blob = new Blob(recordedChunks, { type: "video/webm" });
            const videoURL = URL.createObjectURL(blob);
            recorded.src = videoURL;

            // Set the download link and enable the button
            downloadVideoButton.href = videoURL;
            downloadVideoButton.download = "recorded-video.webm";
            downloadVideoButton.disabled = false;
        };
    })
    .catch((error) => {
        console.error("Error accessing media devices:", error);
    });

// Start recording
startRecordButton.addEventListener("click", () => {
    recordedChunks = [];
    mediaRecorder.start();
    startRecordButton.disabled = true;
    stopRecordButton.disabled = false;
});

// Stop recording
stopRecordButton.addEventListener("click", () => {
    mediaRecorder.stop();
    startRecordButton.disabled = false;
    stopRecordButton.disabled = true;
});

// Reset preview
resetPreviewButton.addEventListener("click", () => {
    preview.srcObject = null;
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then((stream) => {
            preview.srcObject = stream;
        })
        .catch((error) => {
            console.error("Error resetting preview:", error);
        });
});

// Reset recorded video
resetRecordedButton.addEventListener("click", () => {
    recorded.src = "";
    downloadVideoButton.disabled = true;
});

// Upload video
uploadVideoInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
        const videoURL = URL.createObjectURL(file);
        recorded.src = videoURL;

        // Allow download of uploaded video
        downloadVideoButton.href = videoURL;
        downloadVideoButton.download = file.name || "uploaded-video.webm";
        downloadVideoButton.disabled = false;
    }
})

.catch((error) => {
    console.error("Error accessing media devices:", error);
});
