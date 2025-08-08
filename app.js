// Get references to the DOM elements
const canvas = document.getElementById('thermalCanvas');
const ctx = canvas.getContext('2d');
const orientationInput = document.getElementById('orientation');
const orientationValue = document.getElementById('orientationValue');
const deformationValue = document.getElementById('deformationValue');

// Function to draw the part on the canvas
function drawPart(orientation) {
    // Clear the canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Translate to the center of the canvas
    ctx.translate(canvas.width / 2, canvas.height / 2);

    // Rotate the canvas to simulate the part orientation
    ctx.rotate(orientation * Math.PI / 180);

    // Draw a simple square (representing a part) at the center
    ctx.fillStyle = '#4CAF50';
    ctx.fillRect(-50, -50, 100, 100);

    // Reset the canvas transformation
    ctx.resetTransform();
}

// Function to simulate thermal deformation based on orientation
function calculateDeformation(orientation) {
    // Simplified deformation calculation based on orientation (just for visualization)
    const deformation = Math.abs(Math.sin(orientation * Math.PI / 180) * 100);
    return deformation.toFixed(2); // Rounded to 2 decimal places
}

// Function to update the simulation
function updateSimulation() {
    const orientation = orientationInput.value;
    orientationValue.textContent = `${orientation}°`;

    // Draw the part based on orientation
    drawPart(orientation);

    // Calculate and display the thermal deformation
    const deformation = calculateDeformation(orientation);
    deformationValue.textContent = deformation;
}

// Event listener for the orientation slider
orientationInput.addEventListener('input', updateSimulation);

// Initialize the simulation
updateSimulation();
