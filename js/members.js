/**
 * Valmiki Sena Punjab - Member Profile Logic
 * Fetches member data from JSON and generates the digital ID & QR Code.
 */

document.addEventListener('DOMContentLoaded', () => {
    loadMemberProfile();
});

async function loadMemberProfile() {
    const profileContainer = document.getElementById('profile-content');
    
    // 1. Get the Member ID from the URL (e.g., profile.html?id=VSP001)
    const urlParams = new URLSearchParams(window.location.search);
    const memberId = urlParams.get('id');

    if (!memberId) {
        showError(profileContainer, "No Member ID provided in the URL.");
        return;
    }

    try {
        // 2. Fetch the member data from our JSON file
        // Note: Using '../' because this script runs from inside the /members/ folder
        const response = await fetch('../data/members.json');
        
        if (!response.ok) {
            throw new Error(`Failed to load member database.`);
        }

        const members = await response.json();

        // 3. Find the specific member
        const member = members.find(m => m.id === memberId);

        if (!member) {
            showError(profileContainer, `Member with ID "${memberId}" not found in our records.`);
            return;
        }

        // 4. Build and Display the ID Card
        renderProfile(profileContainer, member);

        // 5. Generate the QR Code
        generateQRCode(member.id);

    } catch (error) {
        console.error("Error loading profile:", error);
        showError(profileContainer, "An error occurred while loading the member profile. Please try again later.");
    }
}

function renderProfile(container, member) {
    // Generate the HTML for the ID Card dynamically
    const profileHTML = `
        <div class="id-card">
            <div class="id-card-header">
                <h2>Valmiki Sena Punjab</h2>
                <p>Official Digital Identity Card</p>
            </div>
            
            <img src="${member.image}" alt="${member.name}" class="member-photo" onerror="this.src='../assets/images/placeholder-avatar.png'">
            
            <div class="member-details">
                <h3 class="member-name">${member.name}</h3>
                <p class="member-role">${member.role}</p>
                
                <div class="info-grid">
                    <div class="info-item">
                        <i class="fas fa-id-badge"></i>
                        <div>
                            <small style="color: var(--text-muted); display: block;">ID Number</small>
                            <strong>${member.id}</strong>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <small style="color: var(--text-muted); display: block;">District</small>
                            <strong>${member.district}</strong>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <small style="color: var(--text-muted); display: block;">Contact</small>
                            <strong>+91 ${member.phone}</strong>
                        </div>
                    </div>
                </div>

                <div class="qr-section">
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 5px;">Scan to verify identity</p>
                    <div id="qrcode"></div>
                </div>
            </div>
        </div>
        
        <div style="text-align: center; margin-top: 20px;">
            <button onclick="window.print()" class="btn-primary">
                <i class="fas fa-download"></i> Download / Print ID Card
            </button>
        </div>
    `;

    container.innerHTML = profileHTML;
}

function generateQRCode(memberId) {
    // Get the exact URL for this member's profile
    // This allows someone scanning the QR code on a physical card to open this web page
    const profileUrl = window.location.origin + window.location.pathname + "?id=" + memberId;
    
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = ""; // Clear any existing content

    // Use the QRCode.js library loaded in the HTML
    new QRCode(qrContainer, {
        text: profileUrl,
        width: 120,
        height: 120,
        colorDark : "#0D47A1", // Using the Royal Blue from our theme
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}

function showError(container, message) {
    container.innerHTML = `
        <div class="card error-message">
            <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 15px; color: #ef4444;"></i>
            <p>${message}</p>
            <a href="../index.html" class="btn-outline" style="color: var(--royal-blue); border-color: var(--royal-blue); margin-top: 20px;">Return to Home</a>
        </div>
    `;
}