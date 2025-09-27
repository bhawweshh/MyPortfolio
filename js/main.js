function prepareSectionsForAnimation() {
    const sections = document.querySelectorAll('.sidebar section, .main-content section');

    sections.forEach(section => {
        section.classList.add('reveal');
    });
}

function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
 
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 120; 

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        } else {
            reveals[i].classList.remove('active');
        }
    }
}

document.addEventListener('DOMContentLoaded', prepareSectionsForAnimation);

window.addEventListener('scroll', revealOnScroll);

document.addEventListener('DOMContentLoaded', revealOnScroll);