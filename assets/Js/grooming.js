 // Mobile menu toggle
        const menuBtn = document.getElementById('menuBtn');
        const nav = document.getElementById('nav');
        
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !menuBtn.contains(e.target)) {
                nav.classList.remove('active');
            }
        });
        
        // Filter buttons functionality
        const filterButtons = document.querySelectorAll('.filter-button');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // In a real implementation, you would filter videos here
                // For now, we'll just log the filter
                console.log(`Filtering by: ${button.textContent}`);
            });
        });
        
        // Play button functionality
        const playButtons = document.querySelectorAll('.play-button');
        
        playButtons.forEach(button => {
            button.addEventListener('click', () => {
                // In a real implementation, this would play the video
                alert('Video playback would start here');
            });
        });