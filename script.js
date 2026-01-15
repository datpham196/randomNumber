// DOM elements
const numberDisplay = document.getElementById('numberDisplay');
const numberText = document.getElementById('numberText');
const spinButton = document.getElementById('spinButton');
const titleText = document.getElementById('titleText');

// Animation state
let isSpinning = false;
let animationId = null;
let startTime = null;
let lastUpdateTime = null;
const SPIN_DURATION = 5000; // 5 seconds in milliseconds
const UPDATE_INTERVAL = 80; // Update number every 80ms (slower animation)
const MIN_NUMBER = 1;
const MAX_NUMBER = 380;

// Easing function: ease-out cubic for smooth deceleration
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// Generate random number between min and max (inclusive)
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Update number display during animation
function updateNumber(progress) {
    // Calculate easing - starts fast, slows down
    const eased = easeOutCubic(progress);
    
    // Generate a random number for display during animation
    // As we approach the end, we want to show numbers closer to the target
    const currentRange = MAX_NUMBER - MIN_NUMBER;
    const randomOffset = Math.floor((1 - eased) * currentRange * 0.3);
    const displayNumber = getRandomNumber(
        Math.max(MIN_NUMBER, MIN_NUMBER + randomOffset),
        Math.min(MAX_NUMBER, MAX_NUMBER - randomOffset)
    );
    
    numberText.textContent = displayNumber;
}

// Animation frame function
function animate(currentTime) {
    if (!startTime) {
        startTime = currentTime;
        lastUpdateTime = currentTime;
    }
    
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / SPIN_DURATION, 1);
    
    // Only update number display at specified interval (throttle)
    if (currentTime - lastUpdateTime >= UPDATE_INTERVAL) {
        updateNumber(progress);
        lastUpdateTime = currentTime;
    }
    
    if (progress < 1) {
        // Continue animation
        animationId = requestAnimationFrame(animate);
    } else {
        // Animation complete - show final result
        finishSpin();
    }
}

// Start spinning animation
function startSpin() {
    if (isSpinning) return;
    
    isSpinning = true;
    startTime = null;
    lastUpdateTime = null;
    
    // Generate final random number
    const finalNumber = getRandomNumber(MIN_NUMBER, MAX_NUMBER);
    
    // Store final number in button data attribute
    spinButton.dataset.finalNumber = finalNumber;
    
    // Disable button
    spinButton.disabled = true;
    
    // Update title text
    titleText.textContent = 'Chương trình quay số trúng thưởng';
    
    // Add spinning class for visual effects
    numberDisplay.classList.add('spinning');
    numberDisplay.classList.remove('result');
    
    // Start animation
    animationId = requestAnimationFrame(animate);
}

// Create firework effect
function createFireworks() {
    const container = document.getElementById('fireworksContainer');
    const numberDisplayRect = numberDisplay.getBoundingClientRect();
    const centerX = numberDisplayRect.left + numberDisplayRect.width / 2;
    const centerY = numberDisplayRect.top + numberDisplayRect.height / 2;
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Colors for fireworks - vibrant multi-color
    const colors = [
        '#ff4757', '#ff6b6b', '#ff6348', '#ffa502',
        '#00d2d3', '#54a0ff', '#5f27cd', '#00d2d3',
        '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3',
        '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff',
        '#ff6348', '#ffa502', '#5f27cd', '#48dbfb',
        '#feca57', '#ff9ff3', '#00d2d3', '#54a0ff'
    ];
    
    // Create continuous fireworks for 5 seconds
    const FIREWORKS_DURATION = 5000; // 5 seconds
    const BURST_INTERVAL = 200; // New burst every 200ms
    const TOTAL_BURSTS = Math.floor(FIREWORKS_DURATION / BURST_INTERVAL);
    
    // Create multiple firework bursts continuously
    for (let burstIndex = 0; burstIndex < TOTAL_BURSTS; burstIndex++) {
        setTimeout(() => {
            // Random position for each burst
            const randomX = Math.random() * viewportWidth;
            const randomY = Math.random() * viewportHeight;
            
            const particleCount = 40;
            const angleStep = (Math.PI * 2) / particleCount;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'firework-particle';
                
                // Random color
                const color = colors[Math.floor(Math.random() * colors.length)];
                particle.style.backgroundColor = color;
                particle.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;
                
                // Calculate position and distance
                const angle = angleStep * i + (Math.random() - 0.5) * 0.6;
                const distance = 120 + Math.random() * 150;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                // Set initial position
                particle.style.left = randomX + 'px';
                particle.style.top = randomY + 'px';
                
                // Set animation variables
                particle.style.setProperty('--x', x + 'px');
                particle.style.setProperty('--y', y + 'px');
                
                // Random delay for each particle
                particle.style.animationDelay = Math.random() * 0.2 + 's';
                
                container.appendChild(particle);
                
                // Remove particle after animation
                setTimeout(() => {
                    particle.remove();
                }, 1200);
            }
        }, burstIndex * BURST_INTERVAL);
    }
}

// Finish spinning and show result
function finishSpin() {
    // Get final number
    const finalNumber = parseInt(spinButton.dataset.finalNumber);
    
    // Remove spinning class, add result class
    numberDisplay.classList.remove('spinning');
    numberDisplay.classList.add('result');
    
    // Update title text to congratulations
    titleText.textContent = 'Chúc Mừng';
    
    // Show final number
    numberText.textContent = finalNumber;
    
    // Create fireworks effect
    createFireworks();
    
    // Re-enable button after a short delay
    setTimeout(() => {
        isSpinning = false;
        spinButton.disabled = false;
        numberDisplay.classList.remove('result');
    }, 600);
    
    // Clean up
    animationId = null;
    startTime = null;
}

// Event listeners
spinButton.addEventListener('click', startSpin);

// Keyboard support - press Space or Enter to spin
document.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !isSpinning) {
        e.preventDefault();
        startSpin();
    }
});
