document.addEventListener('DOMContentLoaded', function() {
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');
    const colorDisplay = document.getElementById('color-display');

    // Function to generate a random color in hexadecimal format
    function getRandomColor() {
        // Generate random values for red, green, and blue
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        
        // Convert to hexadecimal and pad with zeros if needed
        const hexR = r.toString(16).padStart(2, '0');
        const hexG = g.toString(16).padStart(2, '0');
        const hexB = b.toString(16).padStart(2, '0');
        
        // Return the color in hex format
        return `#${hexR}${hexG}${hexB}`;
    }

    changeColorBtn.addEventListener('click', function() {
        const newColor = getRandomColor();
        
        colorBox.style.backgroundColor = newColor;
        
        colorDisplay.textContent = `Current Color: ${newColor.toUpperCase()}`;
    });

    const initialColor = '#0e161b';
    colorDisplay.textContent = `Current Color: ${initialColor.toUpperCase()}`;
});
