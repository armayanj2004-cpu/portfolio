document.addEventListener('DOMContentLoaded', () => {
    
    // FEATURE 1: Button Click Event (Resume Download Simulation)
    const downloadBtn = document.getElementById('downloadCvBtn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            // Modifying DOM to show interaction
            downloadBtn.innerHTML = "Downloading... <i class='spinner-border spinner-border-sm'></i>";
            downloadBtn.classList.replace('btn-primary', 'btn-success');
            
            setTimeout(() => {
                alert("CV successfully downloaded! (This is a JavaScript DOM simulation)");
                downloadBtn.innerHTML = "Download CV";
                downloadBtn.classList.replace('btn-success', 'btn-primary');
            }, 1500);
        });
    }

    // FEATURE 2: Dynamic Content Display (Show/Hide Hobbies)
    const toggleBtn = document.getElementById('toggleHobbiesBtn');
    const hobbiesSection = document.getElementById('hobbiesSection');
    
    if (toggleBtn && hobbiesSection) {
        toggleBtn.addEventListener('click', () => {
            if (hobbiesSection.style.display === 'none') {
                hobbiesSection.style.display = 'block';
                toggleBtn.textContent = 'Hide Hobbies';
                toggleBtn.classList.replace('btn-outline-info', 'btn-info');
                toggleBtn.classList.add('text-dark');
            } else {
                hobbiesSection.style.display = 'none';
                toggleBtn.textContent = 'View My Hobbies';
                toggleBtn.classList.replace('btn-info', 'btn-outline-info');
                toggleBtn.classList.remove('text-dark');
            }
        });
    }

    // FEATURE 3: Form Validation (Contact Form)
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Stop page reload
            
            let isValid = true;
            
            // Get inputs and error displays via DOM
            const emailInput = document.getElementById('emailInput');
            const messageInput = document.getElementById('messageInput');
            
            // Validate Email
            if (!emailInput.value.includes('@') || emailInput.value.trim() === '') {
                emailInput.classList.add('is-invalid');
                isValid = false;
            } else {
                emailInput.classList.remove('is-invalid');
                emailInput.classList.add('is-valid');
            }

            // Validate Message
            if (messageInput.value.trim() === '') {
                messageInput.classList.add('is-invalid');
                isValid = false;
            } else {
                messageInput.classList.remove('is-invalid');
                messageInput.classList.add('is-valid');
            }

            // If form is valid, simulate successful submission
            if (isValid) {
                const successMsg = document.getElementById('successMessage');
                successMsg.style.display = 'block';
                
                // Clear the form
                contactForm.reset();
                emailInput.classList.remove('is-valid');
                messageInput.classList.remove('is-valid');

                // Hide success message after 4 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 4000);
            }
        });
    }

    // BONUS: Active Nav highlighting on click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('text-primary', 'fw-bold'));
            this.classList.add('text-primary', 'fw-bold');
        });
    });
});