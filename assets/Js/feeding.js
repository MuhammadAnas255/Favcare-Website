
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu functionality
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuBtn && mainNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });
    }
    
    // Pet type selection functionality
    const petOptions = document.querySelectorAll('.pet-option');
    const feedingGuides = document.querySelectorAll('.feeding-guide-content');
    
    petOptions.forEach(option => {
        option.addEventListener('click', function() {
            const petType = this.getAttribute('data-pet');
            
            // Remove active class from all pet options
            petOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Hide all feeding guides
            feedingGuides.forEach(guide => guide.classList.remove('active'));
            
            // Show the selected feeding guide
            document.getElementById(petType).classList.add('active');
        });
    });
    
    // Age selection functionality for each pet type
    const ageSelectors = document.querySelectorAll('.age-selector');
    
    ageSelectors.forEach(selector => {
        const ageOptions = selector.querySelectorAll('.age-option');
        
        ageOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all age options in this selector
                ageOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked option
                this.classList.add('active');
                
                // Here you could add functionality to filter content by age
                // For now, we'll just update the active state
            });
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (mainNav && mainNav.classList.contains('active') && 
            !mainNav.contains(event.target) && 
            event.target !== mobileMenuBtn && 
            !mobileMenuBtn.contains(event.target)) {
            mainNav.classList.remove('active');
        }
    });
    
    // Handle window resize to ensure proper responsive behavior
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mainNav) {
            mainNav.classList.remove('active');
        }
    });
});
