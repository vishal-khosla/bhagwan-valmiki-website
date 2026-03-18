/**
 * Valmiki Sena Punjab - Member Profile Logic
 * Professional Version: Handles high-fidelity ID rendering and QR verification.
 */

document.addEventListener('DOMContentLoaded', () => {
    loadMemberProfile();
});

async function loadMemberProfile() {
    const loader = document.getElementById('loader');
    const idCard = document.getElementById('id-card');
    const errorMessage = document.getElementById('error-message');
    const actionButtons = document.getElementById('action-buttons');
    
    // 1. Get Member ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const memberId = urlParams.get('id');

    if (!memberId) {
        showError("Invalid Access: No Member ID provided.");
        return;
    }

    try {
        // 2. Fetch the member database
        const response = await fetch('../data/members.json');
        
        if (!response.ok) {
            throw new Error("Database connection failed.");
        }

        const members = await response.json();

        // 3. Find the specific member
        const member = members.find(m => m.id === memberId);

        if (!member) {
            showError(`Identity record for "${memberId}" not found.`);
            return;
        }

        // 4. Populate the HTML fields
        document.getElementById('m-name').textContent = member.name;
        document.getElementById('m-role').textContent = member.role;
        document.getElementById('m-id').textContent = member.id;
        document.getElementById('m-fatherName').textContent = member.fatherName;
        document.getElementById('m-phone').textContent = `+91 ${member.phone}`;
        document.getElementById('m-district').textContent = member.district;
        document.getElementById('m-blood').textContent = member.bloodGroup || 'N/A';
//        document.getElementById('m-issue').textContent = member.issueDate || '---';
//        document.getElementById('m-valid').textContent = member.validTill || '---';
        
        // Update Image with fallback
        const imgElement = document.getElementById('m-image');
        imgElement.src = member.image;
        imgElement.onerror = () => { imgElement.src = '../assets/images/placeholder-avatar.png'; };

        // Verification Badge logic
        const statusBadge = document.getElementById('m-status');
        if (member.status === "Verified") {
            statusBadge.innerHTML = '<i class="fas fa-check-circle me-1"></i>Verified';
            statusBadge.style.backgroundColor = "#10B981";
        } else {
            statusBadge.innerHTML = '<i class="fas fa-clock me-1"></i>Pending';
            statusBadge.style.backgroundColor = "#f59e0b";
        }

        // 5. Generate QR Code for live verification
        generateQRCode(member.id);

        // 6. Reveal the Card
        loader.style.display = 'none';
        idCard.style.display = 'block';
        actionButtons.style.display = 'block';

    } catch (error) {
        console.error("Profile Load Error:", error);
        showError("An encrypted error occurred while verifying the profile.");
    }
}

function generateQRCode(memberId) {
    // This creates the URL that will be encoded in the QR
    const profileUrl = window.location.origin + window.location.pathname + "?id=" + memberId;
    
    const qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = ""; 

    new QRCode(qrContainer, {
        text: profileUrl,
        width: 80, // Slightly smaller for the new footer layout
        height: 80,
        colorDark : "#0A2558", // Professional Dark Blue
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
}

function showError(message) {
    document.getElementById('loader').style.display = 'none';
    const errorBox = document.getElementById('error-message');
    document.getElementById('error-text').textContent = message;
    errorBox.style.display = 'block';
}