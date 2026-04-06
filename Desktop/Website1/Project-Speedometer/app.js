// --- PWA Service Worker Registration ---
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}

// --- DOM Elements ---
const speedValueEl = document.getElementById('speed-value');
const maxSpeedEl = document.getElementById('max-speed');
const accuracyEl = document.getElementById('accuracy');
const headingEl = document.getElementById('heading');
const distanceEl = document.getElementById('distance');
const unitToggle = document.getElementById('unit-toggle');
const maxUnitEl = document.getElementById('max-unit');
const distUnitEl = document.getElementById('dist-unit');
const gpsStatusBtn = document.getElementById('gps-status');
const gpsTextEl = document.getElementById('gps-text');
const errorToast = document.getElementById('error-message');

// --- SVG Gauge Setup ---
const circle = document.getElementById('progress-ring__circle');
const radius = circle.r.baseVal.value;
// Instead of full circle, we do 270 degrees (3/4 of a circle)
const circumference = radius * 2 * Math.PI;
const dashArray = circumference;
circle.style.strokeDasharray = `${dashArray} ${dashArray}`;
// Offset to make it a 270 degree arc
const arcLength = circumference * 0.75;
circle.style.strokeDashoffset = dashArray;

function setProgress(percent) {
    // Percent from 0 to 100
    // Max visual arc size is circumference * 0.75
    const clampedPercent = Math.min(Math.max(percent, 0), 100);
    
    // offset mapping:
    // 0% -> full dashArray (empty dial, since offset = full circumference)
    // 100% -> dashArray - arcLength (full dial)
    const offset = dashArray - (clampedPercent / 100) * arcLength;
    circle.style.strokeDashoffset = offset;
}
// Init at 0
setProgress(0);

// --- App State ---
let isMph = false;
let maxSpeed = 0;
let totalDistance = 0; // in meters
let lastPosition = null;
let watchId = null;

const MS_TO_KMH = 3.6;
const MS_TO_MPH = 2.23694;
const METERS_TO_KM = 0.001;
const METERS_TO_MILES = 0.000621371;

// --- Unit Toggle ---
unitToggle.addEventListener('click', (e) => {
    if (e.target.classList.contains('unit')) {
        // Update Active Button
        document.querySelectorAll('.unit').forEach(el => el.classList.remove('active'));
        e.target.classList.add('active');
        
        isMph = e.target.dataset.unit === 'mph';
        
        // Update Labels
        maxUnitEl.textContent = isMph ? 'mph' : 'km/h';
        distUnitEl.textContent = isMph ? 'mi' : 'km';
        
        // Re-render Data
        updateUI();
    }
});

function calculateDistance(lat1, lon1, lat2, lon2) {
    // Haversine formula
    const R = 6371e3; // metres
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c; 
}

// Store current values for re-rendering on unit change
let currentSpeedMS = 0;

function updateUI() {
    // Convert and Format Speed
    let displaySpeed = 0;
    if (currentSpeedMS > 0) {
        displaySpeed = isMph ? currentSpeedMS * MS_TO_MPH : currentSpeedMS * MS_TO_KMH;
    }
    
    // Max Speed
    let displayMax = 0;
    if (maxSpeed > 0) {
         displayMax = isMph ? maxSpeed * MS_TO_MPH : maxSpeed * MS_TO_KMH;
    }

    // Distance
    const displayDist = isMph ? totalDistance * METERS_TO_MILES : totalDistance * METERS_TO_KM;

    // Update DOM
    speedValueEl.textContent = Math.round(displaySpeed);
    
    // Update Max Speed (keep standard node structure)
    maxSpeedEl.innerHTML = `${Math.round(displayMax)} <small id="max-unit">${isMph ? 'mph' : 'km/h'}</small>`;
    
    // Update Distance
    distanceEl.innerHTML = `${displayDist.toFixed(2)} <small id="dist-unit">${isMph ? 'mi' : 'km'}</small>`;

    // Gauge Progress
    // Assume 180 km/h or 120 mph as max of gauge
    const maxGaugeSpeed = isMph ? 120 : 180; 
    let percent = (displaySpeed / maxGaugeSpeed) * 100;
    setProgress(percent);
}

function showError(msg) {
    errorToast.textContent = msg;
    errorToast.classList.remove('hidden');
    gpsStatusBtn.className = 'gps-error';
    gpsTextEl.textContent = 'GPS Error';
    
    setTimeout(() => {
        errorToast.classList.add('hidden');
    }, 4000);
}

// --- Geolocation ---
function startTracking() {
    if (!('geolocation' in navigator)) {
        showError('Geolocation is not supported by your browser');
        return;
    }

    gpsStatusBtn.className = 'gps-searching';
    gpsTextEl.textContent = 'Finding Satellites...';

    const options = {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000
    };

    watchId = navigator.geolocation.watchPosition(
        (position) => {
            const { speed, accuracy, heading, latitude, longitude } = position.coords;
            
            // Status Update
            gpsStatusBtn.className = 'gps-active';
            gpsTextEl.textContent = 'Active';

            // Accuracy
            accuracyEl.innerHTML = `${Math.round(accuracy)} <small>m</small>`;
            
            // Filter out low accuracy jumps (optional refine)
            if (accuracy > 50) return; // Ignore very bad precision

            // Speed Update (speed is in meters/second)
            // It can be null on stationary devices sometimes
            currentSpeedMS = speed !== null ? Math.max(0, speed) : 0;
            
            if (currentSpeedMS > maxSpeed) {
                maxSpeed = currentSpeedMS;
            }

            // Heading Update
            if (heading !== null && heading !== NaN && currentSpeedMS > 0.5) {
                headingEl.innerHTML = `${Math.round(heading)}<small>°</small>`;
            } else if (currentSpeedMS <= 0.5) {
                // If basically stopped, might not have valid heading
            }

            // Distance Update
            if (lastPosition) {
                const dist = calculateDistance(
                    lastPosition.latitude,
                    lastPosition.longitude,
                    latitude,
                    longitude
                );
                // Only add if moving to avoid GPS drift adding fake distance
                if (dist > 1 && currentSpeedMS > 0.5) { 
                    totalDistance += dist;
                }
            }
            
            lastPosition = { latitude, longitude };
            
            // Re-render
            updateUI();
        },
        (error) => {
            console.error(error);
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    showError("Location access denied.");
                    break;
                case error.POSITION_UNAVAILABLE:
                    showError("Location information is unavailable.");
                    break;
                case error.TIMEOUT:
                    showError("The request to get user location timed out.");
                    gpsStatusBtn.className = 'gps-searching';
                    gpsTextEl.textContent = 'Reconnecting...';
                    break;
                default:
                    showError("An unknown error occurred.");
                    break;
            }
        },
        options
    );
}

// Start
startTracking();
