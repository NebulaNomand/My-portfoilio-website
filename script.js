// Navigation
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        navLinks.classList.remove('active');
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Contact form
function sendEmail(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Replace with your email
    const mailtoLink = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    window.location.href = mailtoLink;

    showMessage('success-message');
    document.getElementById('contact-form').reset();
}

function showMessage(messageId) {
    const message = document.getElementById(messageId);
    message.style.display = 'block';
    setTimeout(() => {
        message.style.display = 'none';
    }, 3000);
}

// Scroll to top
const scrollButton = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        scrollButton.classList.add('active');
    } else {
        scrollButton.classList.remove('active');
    }
});

scrollButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
function saveAboutMe() {
    const aboutText = document.getElementById('about-text').innerHTML;
    localStorage.setItem('aboutMe', aboutText);
    alert('Your about section has been saved!');
}

// Load saved about text when page loads
window.addEventListener('load', () => {
    const savedAbout = localStorage.getItem('aboutMe');
    if (savedAbout) {
        document.getElementById('about-text').innerHTML = savedAbout;
    }
});
// Project management functions
function saveProject(button) {
    const projectCard = button.parentElement;
    const projectData = {
        title: projectCard.querySelector('.project-title').textContent,
        description: projectCard.querySelector('.project-desc').textContent,
        url: projectCard.querySelector('.project-url').value
    };

    const projectId = Array.from(projectCard.parentElement.children).indexOf(projectCard);
    localStorage.setItem(`project_${projectId}`, JSON.stringify(projectData));

    alert('Project saved successfully!');
}

// Load saved projects when page loads
window.addEventListener('load', () => {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach((card, index) => {
        const savedProject = localStorage.getItem(`project_${index}`);
        if (savedProject) {
            const projectData = JSON.parse(savedProject);
            card.querySelector('.project-title').textContent = projectData.title;
            card.querySelector('.project-desc').textContent = projectData.description;
            card.querySelector('.project-url').value = projectData.url;
        }

        // Add click handler for view button
        card.querySelector('.view-project').addEventListener('click', () => {
            const url = card.querySelector('.project-url').value;
            if (url) {
                window.open(url, '_blank');
            } else {
                alert('Please add a project URL first!');
            }
        });
    });
});
function sendEmail(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Replace with your email
    const mailtoLink = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    window.location.href = mailtoLink;

    showMessage('success-message');
    document.getElementById('contact-form').reset();
}

function showMessage(messageId) {
    const message = document.getElementById(messageId);
    message.style.display = 'block';
    setTimeout(() => {
        message.style.display = 'none';
    }, 3000);
}