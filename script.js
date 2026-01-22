// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    const progressSteps = document.querySelectorAll('.progress-step');
    const sections = document.querySelectorAll('.seed-section');

    // Function to switch to a specific section
    function switchSection(sectionId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Remove active state from all nav buttons
        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        // Remove active state from all progress steps
        progressSteps.forEach(step => {
            step.classList.remove('active');
        });

        // Show the selected section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Activate the corresponding nav button
        const targetNavBtn = document.querySelector(`.nav-btn[data-section="${sectionId}"]`);
        if (targetNavBtn) {
            targetNavBtn.classList.add('active');
        }

        // Activate the corresponding progress step
        const targetProgressStep = document.querySelector(`.progress-step[data-section="${sectionId}"]`);
        if (targetProgressStep) {
            targetProgressStep.classList.add('active');
        }

        // Scroll to top smoothly
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Save current section to localStorage
        localStorage.setItem('currentSeedSection', sectionId);
    }

    // Add click event listeners to navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            switchSection(sectionId);
        });
    });

    // Add click event listeners to progress steps
    progressSteps.forEach(step => {
        step.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            switchSection(sectionId);
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        const currentSection = document.querySelector('.seed-section.active');
        if (!currentSection) return;

        const currentId = currentSection.id;
        const sectionOrder = ['specify', 'evaluate', 'experiment', 'deploy', 'scale'];
        const currentIndex = sectionOrder.indexOf(currentId);

        // Left arrow or 'p' for previous
        if ((e.key === 'ArrowLeft' || e.key === 'p') && currentIndex > 0) {
            switchSection(sectionOrder[currentIndex - 1]);
        }

        // Right arrow or 'n' for next
        if ((e.key === 'ArrowRight' || e.key === 'n') && currentIndex < sectionOrder.length - 1) {
            switchSection(sectionOrder[currentIndex + 1]);
        }

        // Number keys 1-5
        if (e.key >= '1' && e.key <= '5') {
            const index = parseInt(e.key) - 1;
            switchSection(sectionOrder[index]);
        }
    });

    // Restore last viewed section from localStorage
    const savedSection = localStorage.getItem('currentSeedSection');
    if (savedSection && document.getElementById(savedSection)) {
        switchSection(savedSection);
    }

    // Add smooth scroll behavior for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation on hover for content boxes
    const contentBoxes = document.querySelectorAll('.content-box');
    contentBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.transition = 'transform 0.3s ease';
        });

        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Print functionality (Ctrl+P or Cmd+P will show print-friendly view)
    window.addEventListener('beforeprint', function() {
        // Show all sections for printing
        sections.forEach(section => {
            section.style.display = 'block';
        });
    });

    window.addEventListener('afterprint', function() {
        // Restore normal view
        sections.forEach(section => {
            if (!section.classList.contains('active')) {
                section.style.display = 'none';
            }
        });
    });

    // Add a simple tooltip functionality for abbreviations
    const abbreviations = document.querySelectorAll('abbr');
    abbreviations.forEach(abbr => {
        abbr.style.cursor = 'help';
        abbr.style.textDecoration = 'underline dotted';
    });

    console.log('🌱 SEEDS Framework loaded successfully!');
    console.log('💡 Keyboard shortcuts:');
    console.log('   - Arrow keys (←/→) or P/N: Navigate between sections');
    console.log('   - Number keys (1-5): Jump to specific sections');
});
