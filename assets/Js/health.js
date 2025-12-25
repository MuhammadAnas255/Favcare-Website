 // Mobile menu functionality
        const menuBtn = document.getElementById('menuBtn');
        const nav = document.getElementById('nav');
        
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // Toggle dropdowns for mobile
            if (window.innerWidth <= 768) {
                const dropdowns = document.querySelectorAll('.dropdown');
                dropdowns.forEach(dropdown => {
                    dropdown.classList.remove('show');
                });
            }
        });
        
        // Category switching functionality
        const categoryCards = document.querySelectorAll('.category-card');
        const healthContents = document.querySelectorAll('.health-tips-content');
        
        categoryCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.getAttribute('data-category');
                
                // Update active category
                categoryCards.forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                
                // Show relevant content
                healthContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === category) {
                        content.classList.add('active');
                    }
                });
            });
        });
        
        // Mobile dropdown functionality
        if (window.innerWidth <= 768) {
            const navItems = document.querySelectorAll('nav ul li');
            
            navItems.forEach(item => {
                if (item.querySelector('.dropdown')) {
                    item.addEventListener('click', (e) => {
                        if (e.target.tagName === 'A' && e.target.parentElement.classList.contains('nav-item-wrapper')) {
                            e.preventDefault();
                            const dropdown = item.querySelector('.dropdown');
                            dropdown.classList.toggle('show');
                        }
                    });
                }
            });
        }