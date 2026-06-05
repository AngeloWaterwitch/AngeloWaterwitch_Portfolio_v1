// Contact Form Submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();

  // Grab the input values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  // Clear previous messages
  document.getElementById('success-message').innerText = '';
  document.getElementById('error-message').innerText = '';

  // Basic validation
  if (name === '' || email === '' || message === '') {
    document.getElementById('error-message').innerText = 'Please fill in all fields';
    return;
  }

  // Email format validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById('error-message').innerText = 'Please enter a valid email address';
    return;
  }

  // Show loading state (optional)
  const submitButton = document.getElementById('submit-button');
  submitButton.disabled = true; // Disable the button
  submitButton.innerText = 'Sending...'; // Change button text

  // Process the form data (e.g., send to backend)
  fetch('/your-backend-endpoint', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, message }),
  })
  .then(response => {
    if (response.ok) {
      // Success message
      document.getElementById('success-message').innerText = 'Message sent successfully!';
    } else {
      return response.json().then(error => {
        throw new Error(error.message || 'Something went wrong');
      });
    }
  })
  .catch(error => {
    document.getElementById('error-message').innerText = 'Error: ' + error.message;
  })
  .finally(() => {
    // Clear the form and reset button state
    document.getElementById('contact-form').reset();
    submitButton.disabled = false; // Re-enable the button
    submitButton.innerText = 'Send Message'; // Reset button text
  });
});

// Burger Menu Functionality
document.getElementById('burger-menu').addEventListener('click', function() {
  const navLinks = document.getElementById('nav-links');
  navLinks.classList.toggle('active'); // Toggle the 'active' class
  // Optionally add aria-expanded for accessibility
  const isOpen = navLinks.classList.contains('active');
  this.setAttribute('aria-expanded', isOpen);
});

