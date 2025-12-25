 // Mobile Menu Toggle
        document.addEventListener('DOMContentLoaded', function() {
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mainNav = document.getElementById('mainNav');
            
            mobileMenuBtn.addEventListener('click', function() {
                mainNav.classList.toggle('active');
                
                // Change icon between bars and times
                const icon = mobileMenuBtn.querySelector('i');
                if (icon.classList.contains('fa-bars')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
            
            // Close mobile menu when clicking on a link
            const navLinks = mainNav.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    mainNav.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                });
            });
            
            // Category Selection
            const categoryCards = document.querySelectorAll('.category-card');
            const trainingTipsContents = document.querySelectorAll('.training-tips-content');
            
            categoryCards.forEach(card => {
                card.addEventListener('click', function() {
                    const category = this.getAttribute('data-category');
                    
                    // Remove active class from all cards and contents
                    categoryCards.forEach(c => c.classList.remove('active'));
                    trainingTipsContents.forEach(content => content.classList.remove('active'));
                    
                    // Add active class to clicked card and corresponding content
                    this.classList.add('active');
                    document.getElementById(category).classList.add('active');
                });
            });
            
            // Audio Play Buttons
            const playButtons = document.querySelectorAll('.play-button');
            
            playButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const icon = this.querySelector('i');
                    
                    // Toggle play/pause icon
                    if (icon.classList.contains('fa-play')) {
                        icon.classList.remove('fa-play');
                        icon.classList.add('fa-pause');
                    } else {
                        icon.classList.remove('fa-pause');
                        icon.classList.add('fa-play');
                    }
                    
                    // In a real application, this would control audio playback
                    console.log('Audio play/pause clicked');
                });
            });
        });