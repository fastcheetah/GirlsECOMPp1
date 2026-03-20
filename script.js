/* ===================================
   VOTE BUTTON FUNCTIONALITY
   =================================== */

const voteButtons = document.querySelectorAll('.btn-vote');

voteButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Get the votes element for this candidate
        const votesElement = button.parentElement.querySelector('.votes');
        let voteCount = parseInt(votesElement.textContent);
        
        // Increment vote count
        voteCount += 1;
        votesElement.textContent = voteCount + ' Votes';
        
        // Visual feedback - button animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        // Show vote notification
        showVoteNotification('Vote counted! Thank you for voting.');
    });
});

/* ===================================
   VOTE NOTIFICATION
   =================================== */

function showVoteNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ef4444;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 9999;
        font-weight: 600;
        font-size: 14px;
        animation: slideInNotification 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

/* ===================================
   SMOOTH SCROLL FOR NAVIGATION
   =================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const element = document.querySelector(href);
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ===================================
   ADD CSS ANIMATIONS
   =================================== */

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInNotification {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutNotification {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ===================================
   PAGE LOAD
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    console.log('Best School Girl Voting website loaded!');
});

/* ===================================
   SIMULATE LIVE VOTE UPDATES
   =================================== */

setInterval(() => {
    const votesElements = document.querySelectorAll('.votes');
    votesElements.forEach(element => {
        // Randomly update some vote counts
        if (Math.random() > 0.85) {
            let count = parseInt(element.textContent);
            count += Math.floor(Math.random() * 2) + 1;
            element.textContent = count + ' Votes';
        }
    });
}, 15000); // Update every 15 seconds
