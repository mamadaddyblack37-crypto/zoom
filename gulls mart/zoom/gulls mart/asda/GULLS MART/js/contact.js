// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(e);
            const contactData = {
                name: formData.get('name'),
                phone: formData.get('phone'),
                email: formData.get('email'),
                message: formData.get('message'),
                date: new Date().toISOString()
            };
            
            // Save contact message to localStorage (in a real app, this would be sent to a server)
            const messages = JSON.parse(localStorage.getItem('gullsMartMessages')) || [];
            messages.push(contactData);
            localStorage.setItem('gullsMartMessages', JSON.stringify(messages));
            
            // Show success message
            if (typeof showAppNotification === 'function') {
                showAppNotification('Thank you for your message! We will contact you soon.');
            } else {
                alert('Thank you for your message! We will contact you soon.');
            }
            contactForm.reset();
        });
    }
});
