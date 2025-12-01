
// Initialize AOS 
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
        offset: 120, // offset (in px) from the original trigger point
        delay: 0, // values from 0 to 3000, with step 50ms
        duration: 800, // values from 0 to 3000, with step 50ms
        easing: 'ease', // default easing for AOS animations
        once: true, // whether animation should only happen once - while scrolling down
        mirror: false, // whether elements should animate out while scrolling past them
        anchorPlacement: 'top-bottom', // defines which position of the element regarding the window should trigger the animation
    });
});


// Mobile Menu Script
const menuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');
const closeIcon = document.getElementById('close-icon');

menuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked
const mobileLinks = document.querySelectorAll('#mobile-menu a');
mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.remove('hidden');
                closeIcon.classList.add('hidden');
            });
});
   
  
// Index Contact form
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const submitButton = document.getElementById('submitButton');
    const popupMessage = document.getElementById('popupMessage');

    // Function to display the dynamic message box
    function displayMessage(message, isSuccess = true) {
        formMessage.textContent = message;
        formMessage.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');
        
        if (isSuccess) {
            formMessage.classList.add('bg-green-100', 'text-green-700');
            // Show the original success popup as well for a richer UX
            popupMessage.classList.remove('hidden'); 
        } else {
            formMessage.classList.add('bg-red-100', 'text-red-700');
        }
    }

    // Function to close the success popup
    window.closePopup = function() {
        popupMessage.classList.add('hidden');
    }

    // Basic Client-side Validation (for email)
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent default form submission

        // 1. **Client-side Validation Check**
        const emailInput = document.getElementById('email').value;
        if (!isValidEmail(emailInput)) {
            displayMessage('Please enter a valid email address.', false);
            return; // Stop submission
        }

        // Clear previous messages and disable the button
        formMessage.classList.add('hidden');
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        try {
            // 2. **Collect Form Data**
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            // 3. **Simulate Asynchronous Submission (Replace with your actual backend endpoint)**
            
            // This is a placeholder for an actual fetch request to your server.
            // Example of a real request:
            /*
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            
            if (!response.ok) {
                throw new Error('Server submission failed.');
            }
            */
            
            // Simulation: Wait 2 seconds for a fake server response
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // 4. **Success Handling**
            displayMessage('Your message has been sent successfully!', true);
            form.reset(); // Clear the form fields

        } catch (error) {
            // 5. **Error Handling**
            console.error('Submission Error:', error);
            displayMessage('An error occurred. Please try again later.', false);
            
        } finally {
            // 6. **Reset Button State**
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
        }
    });
});

// Newsletter
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('newsletterForm');
        const emailInput = document.getElementById('newsletterEmail');
        const submitButton = document.getElementById('newsletterSubmitBtn');
        const messageContainer = document.getElementById('newsletterMessage');

        // Function to validate email format
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(String(email).toLowerCase());
        }

        // Function to display dynamic feedback
        function displayMessage(message, isSuccess = true) {
            messageContainer.textContent = message;
            messageContainer.classList.remove('hidden', 'bg-red-500', 'bg-green-500');
            
            if (isSuccess) {
                // Tailwind classes for success message
                messageContainer.classList.add('bg-green-500', 'text-white');
            } else {
                // Tailwind classes for error message
                messageContainer.classList.add('bg-red-500', 'text-white');
            }
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault(); // Prevent default form submission

            const email = emailInput.value;
            
            // 1. **Client-side Validation**
            if (!isValidEmail(email)) {
                displayMessage('Please enter a valid email address.', false);
                return; // Stop submission
            }
            
            // Clear previous messages and disable the button
            messageContainer.classList.add('hidden');
            submitButton.disabled = true;
            submitButton.classList.add('opacity-50'); 
            submitButton.innerHTML = '...'; // Change text/icon to indicate loading

            try {
                // 2. **Collect Form Data**
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());
                
                // 3. **Simulate Asynchronous Submission (Replace with your actual backend endpoint)**
                // In a real application, you would use 'fetch' here:
                /*
                const response = await fetch('/api/subscribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                });
                if (!response.ok) {
                    throw new Error('Subscription failed.');
                }
                */
                
                // Simulation: Wait 1.5 seconds for a fake server response
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // 4. **Success Handling**
                displayMessage('Subscribed! Check your inbox.', true);
                form.reset(); // Clear the email field

            } catch (error) {
                // 5. **Error Handling**
                console.error('Subscription Error:', error);
                displayMessage('Could not subscribe. Please try again.', false);
                
            } finally {
                // 6. **Reset Button State**
                submitButton.disabled = false;
                submitButton.classList.remove('opacity-50');
                submitButton.innerHTML = '&rarr;'; // Reset button content
            }
        });
    });




// Property 

        // const valuationForm = document.querySelector('#contact form');

        // valuationForm.addEventListener('submit', function (e) {
        // e.preventDefault();

        // const name = document.getElementById('name').value.trim();
        // const email = document.getElementById('email').value.trim();
        // const address = document.getElementById('address').value.trim();
        // const type = document.getElementById('type').value;
        // const message = document.getElementById('message').value.trim();

        // if (!name || !email || !address || !type || !message) {
        //     showAlert('⚠️ Please fill out all fields before submitting.', 'error');
        //     return;
        // }

        // const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // if (!emailPattern.test(email)) {
        //     showAlert('📧 Please enter a valid email address.', 'error');
        //     return;
        // }

        // showAlert('✅ Thank you, ' + name + '! Your valuation request has been received. Our specialist will contact you soon.', 'success');
        // setTimeout(() => valuationForm.reset(), 1000);
        // });

        // function showAlert(message, type) {
        // const existingAlert = document.querySelector('.form-alert');
        // if (existingAlert) existingAlert.remove();

        // const alertDiv = document.createElement('div');
        // alertDiv.className =
        //     'form-alert text-center p-4 mt-4 rounded-lg font-medium ' +
        //     (type === 'success'
        //     ? 'bg-green-100 text-green-800 border border-green-300'
        //     : 'bg-red-100 text-red-800 border border-red-300');

        // alertDiv.textContent = message;
        // valuationForm.appendChild(alertDiv);
        // setTimeout(() => alertDiv.remove(), 5000);
        // }




  // Wait until page fully loads Pre loader
    window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");
    // Fade-out effect
    preloader.style.opacity = "0";
    preloader.style.transition = "opacity 0.6s ease";

    // After fade-out, remove it completely
    setTimeout(() => {
      preloader.style.display = "none";
    }, 600);
  });