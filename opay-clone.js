// Password validation and login functionality
const passwordInput = document.getElementById('passwordInput');
const loginBtn = document.getElementById('loginBtn');
const errorMessage = document.getElementById('errorMessage');

passwordInput.addEventListener('input', function(e) {
    let value = e.target.value;
    
    // Remove any non-digit characters
    value = value.replace(/\D/g, '');
    
    // Limit to 6 digits
    if (value.length > 6) {
        value = value.slice(0, 6);
    }
    
    e.target.value = value;
    
    // Validation
    if (value.length === 0) {
        errorMessage.textContent = '';
        loginBtn.disabled = true;
    } else if (value.length < 6) {
        errorMessage.textContent = 'Password must be exactly 6 digits';
        loginBtn.disabled = true;
    } else if (value.length === 6) {
        errorMessage.textContent = '';
        loginBtn.disabled = false;
    }
});

// Prevent non-numeric input
passwordInput.addEventListener('keypress', function(e) {
    if (!/\d/.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
        e.preventDefault();
    }
});

// Login functionality
loginBtn.addEventListener('click', function() {
    const password = passwordInput.value;
    if (password.length === 6 && /^\d{6}$/.test(password)) {
        // Hide login page and show home page
        document.getElementById('login-page').classList.remove('active');
        document.getElementById('home-page').classList.add('active', 'page-enter');
        
        // Set home as active in navigation
        document.querySelector('.nav-item[data-page="home"]').classList.add('active');
        
        setTimeout(() => {
            document.getElementById('home-page').classList.remove('page-enter');
        }, 300);
    }
});

// Navigation functionality
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetPage = this.dataset.page;
        
        // Remove active class from all pages and nav items
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active', 'page-enter'));
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        
        // Add active class to target page and nav item
        document.getElementById(targetPage + '-page').classList.add('active', 'page-enter');
        this.classList.add('active');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            document.getElementById(targetPage + '-page').classList.remove('page-enter');
        }, 300);
    });
});

// Card tab functionality
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('tab')) {
        document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
        e.target.classList.add('active');
        
        // You can add logic here to switch between virtual and physical card views
        if (e.target.textContent === 'Virtual Card') {
            // Show virtual card design
            console.log('Switching to virtual card view');
        } else {
            // Show physical card design (already shown)
            console.log('Switching to physical card view');
        }
    }
});

// Add some interactive elements
document.addEventListener('click', function(e) {
    // Handle "Go" button clicks in rewards
    if (e.target.classList.contains('go-btn')) {
        e.target.textContent = 'Loading...';
        setTimeout(() => {
            e.target.textContent = 'Go';
            alert('Feature coming soon!');
        }, 1000);
    }
    
    // Handle service item clicks
    if (e.target.closest('.service-item')) {
        const serviceName = e.target.closest('.service-item').querySelector('.service-label').textContent;
        alert(`${serviceName} service coming soon!`);
    }
    
    // Handle menu item clicks in Me page
    if (e.target.closest('.menu-item') && document.getElementById('me-page').classList.contains('active')) {
        const menuTitle = e.target.closest('.menu-item').querySelector('.menu-title').textContent;
        alert(`${menuTitle} feature coming soon!`);
    }
});

// Add balance visibility toggle
document.addEventListener('click', function(e) {
    if (e.target.textContent === '👁️') {
        const balanceElements = document.querySelectorAll('.balance-amount');
        balanceElements.forEach(el => {
            if (el.style.filter === 'blur(5px)') {
                el.style.filter = 'none';
                e.target.textContent = '👁️';
            } else {
                el.style.filter = 'blur(5px)';
                e.target.textContent = '🙈';
            }
        });
    }
});

// Add some loading states
function addLoadingState(button) {
    const originalText = button.textContent;
    button.textContent = 'Loading...';
    button.disabled = true;
    
    setTimeout(() => {
        button.textContent = originalText;
        button.disabled = false;
    }, 2000);
}

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    // Set initial state
    document.getElementById('login-page').classList.add('active');
    
    // Add some subtle animations
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add touch feedback for buttons
document.addEventListener('touchstart', function(e) {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('action-btn')) {
        e.target.style.transform = 'scale(0.95)';
    }
});

document.addEventListener('touchend', function(e) {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('action-btn')) {
        e.target.style.transform = 'scale(1)';
    }
});

// Handle Enter key press on password input
passwordInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !loginBtn.disabled) {
        loginBtn.click();
    }
});

// Add smooth scrolling for long pages
document.addEventListener('scroll', function() {
    // Add any scroll-based animations here if needed
});

// Simulate real-time balance updates (optional)
setInterval(() => {
    const interestElement = document.querySelector('[style*="Interest Credited Today"]');
    if (interestElement && Math.random() > 0.95) {
        // Randomly update interest (very rarely)
        const currentAmount = parseFloat(interestElement.textContent.match(/[\d.]+/)[0]);
        const newAmount = (currentAmount + 0.01).toFixed(2);
        interestElement.innerHTML = interestElement.innerHTML.replace(/[\d.]+/, newAmount);
    }
}, 10000); // Check every 10 seconds

// Handle card application
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('get-card-btn')) {
        const termsCheckbox = document.getElementById('terms');
        if (!termsCheckbox.checked) {
            alert('Please accept the Terms & Conditions to continue.');
            return;
        }
        
        e.target.textContent = 'Processing...';
        e.target.disabled = true;
        
        setTimeout(() => {
            alert('Card application submitted successfully! You will receive your card within 5-7 business days.');
            e.target.textContent = 'Get It Now';
            e.target.disabled = false;
        }, 2000);
    }
});

// Handle savings button click
document.addEventListener('click', function(e) {
    if (e.target.textContent === 'Save Now') {
        e.target.textContent = 'Loading...';
        setTimeout(() => {
            alert('Savings feature coming soon! Earn up to 15% annual interest.');
            e.target.textContent = 'Save Now';
        }, 1000);
    }
});

// Handle Add Money button
document.addEventListener('click', function(e) {
    if (e.target.textContent === '+ Add Money') {
        e.target.textContent = 'Loading...';
        setTimeout(() => {
            alert('Add money feature coming soon! Fund your account easily.');
            e.target.textContent = '+ Add Money';
        }, 1000);
    }
});

// Handle View button for safety tips
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('view-btn')) {
        alert('Safety Tips:\n\n1. Never share your password with anyone\n2. Enable two-factor authentication\n3. Verify transactions before confirming\n4. Use secure networks for banking\n5. Regularly check your account statements');
    }
});

// Handle Get button for promotions
document.addEventListener('click', function(e) {
    if (e.target.textContent === 'Get' && e.target.style.background.includes('rgba(255,255,255,0.2)')) {
        e.target.textContent = 'Loading...';
        setTimeout(() => {
            alert('Congratulations! You have been entered into the ₦1k bonus draw. Make large transactions to increase your chances!');
            e.target.textContent = 'Entered';
            e.target.disabled = true;
        }, 1500);
    }
});

// Prevent form submission on Enter key for better UX
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.type !== 'submit') {
        // Only allow Enter on password input to trigger login
        if (e.target.id === 'passwordInput' && !loginBtn.disabled) {
            loginBtn.click();
        }
        e.preventDefault();
    }
});

// Add haptic feedback simulation (visual feedback for touch devices)
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON' || e.target.classList.contains('nav-item') || e.target.classList.contains('action-btn')) {
        // Add a subtle flash effect
        const originalBackground = e.target.style.background;
        e.target.style.background = 'rgba(255, 255, 255, 0.1)';
        
        setTimeout(() => {
            e.target.style.background = originalBackground;
        }, 100);
    }
});

// Handle finance tab switching
document.addEventListener('click', function(e) {
    if (e.target.textContent === 'Savings' || e.target.textContent === 'Loan') {
        // Remove active state from all finance tabs
        document.querySelectorAll('#finance-page button').forEach(btn => {
            btn.style.borderBottom = 'none';
            btn.style.color = '#888';
        });
        
        // Add active state to clicked tab
        e.target.style.borderBottom = '2px solid #00d4aa';
        e.target.style.color = 'white';
        
        if (e.target.textContent === 'Loan') {
            alert('Loan feature coming soon! Get instant loans up to ₦500,000 with competitive rates.');
        }
    }
});

// Simulate network delays for realistic feel
function simulateNetworkDelay(callback, delay = 1000) {
    setTimeout(callback, delay);
}

// Add loading states to all interactive elements
function addUniversalLoadingStates() {
    document.addEventListener('click', function(e) {
        const clickableElements = ['button', 'a', '.service-item', '.menu-item', '.action-btn'];
        
        if (clickableElements.some(selector => e.target.matches(selector) || e.target.closest(selector))) {
            const element = e.target.matches('button') ? e.target : e.target.closest('button, a, .service-item, .menu-item, .action-btn');
            
            if (element && !element.classList.contains('nav-item') && !element.classList.contains('tab')) {
                const originalContent = element.innerHTML;
                element.style.opacity = '0.7';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                }, 200);
            }
        }
    });
}

// Initialize universal loading states
addUniversalLoadingStates();

// Add swipe gesture support for page navigation (basic implementation)
let startX = 0;
let currentX = 0;
let isSwipeActive = false;

document.addEventListener('touchstart', function(e) {
    startX = e.touches[0].clientX;
    isSwipeActive = true;
});

document.addEventListener('touchmove', function(e) {
    if (!isSwipeActive) return;
    currentX = e.touches[0].clientX;
});

document.addEventListener('touchend', function(e) {
    if (!isSwipeActive) return;
    
    const diffX = startX - currentX;
    const minSwipeDistance = 50;
    
    if (Math.abs(diffX) > minSwipeDistance) {
        const currentPage = document.querySelector('.page.active').id;
        const pages = ['home-page', 'rewards-page', 'finance-page', 'cards-page', 'me-page'];
        const currentIndex = pages.indexOf(currentPage);
        
        let newIndex;
        if (diffX > 0 && currentIndex < pages.length - 1) {
            // Swipe left - next page
            newIndex = currentIndex + 1;
        } else if (diffX < 0 && currentIndex > 0) {
            // Swipe right - previous page
            newIndex = currentIndex - 1;
        }
        
        if (newIndex !== undefined) {
            const newPageName = pages[newIndex].replace('-page', '');
            document.querySelector(`[data-page="${newPageName}"]`).click();
        }
    }
    
    isSwipeActive = false;
});

// Handle wallet card interactions
document.addEventListener('click', function(e) {
    if (e.target.closest('.wallet-card')) {
        const walletCard = e.target.closest('.wallet-card');
        const walletTitle = walletCard.querySelector('.wallet-title').textContent;
        
        // Add click feedback
        walletCard.style.transform = 'scale(0.98)';
        setTimeout(() => {
            walletCard.style.transform = 'scale(1)';
        }, 150);
        
        // Show wallet-specific information
        switch(walletTitle) {
            case 'Wallet':
                alert('Main Wallet: ₦20,218.08\nAvailable for transfers and payments');
                break;
            case 'OWealth':
                alert('OWealth: ₦0.90\nEarn daily returns up to 15% annually');
                break;
            case 'Targets':
                alert('Savings Targets: Coming Soon!\nSet goals and save automatically');
                break;
            case 'SafeBox':
                alert('SafeBox: Coming Soon!\nAutomatic savings made easy');
                break;
            case 'Fixed':
                alert('Fixed Deposits: Coming Soon!\nLock funds for higher returns');
                break;
            case 'Spend & Save':
                alert('Spend & Save: Coming Soon!\nSave while you spend');
                break;
        }
    }
});

// Handle reward category clicks
document.addEventListener('click', function(e) {
    if (e.target.closest('.category-card')) {
        const categoryCard = e.target.closest('.category-card');
        const categoryName = categoryCard.textContent.trim();
        
        // Add click animation
        categoryCard.style.transform = 'scale(0.95)';
        setTimeout(() => {
            categoryCard.style.transform = 'scale(1)';
        }, 200);
        
        switch(categoryName) {
            case 'Friday Bonus':
                alert('Friday Bonus!\nGet special rewards every Friday. Complete transactions to unlock bonuses!');
                break;
            case 'Refer Friends':
                alert('Refer Friends & Earn!\nInvite friends and earn ₦500 for each successful referral');
                break;
            case 'Spin & Win':
                alert('Spin & Win!\nSpin the wheel daily for a chance to win amazing prizes up to ₦10,000!');
                break;
            case 'Play4aChild':
                alert('Play4aChild!\nSupport children in need while earning rewards. Every transaction helps!');
                break;
        }
    }
});

// Handle transaction history interaction
document.addEventListener('click', function(e) {
    if (e.target.textContent === 'Transaction History >') {
        alert('Transaction History\n\n✅ Transfer to REKIYAT SEMO GA... -₦1,650.00\n   Sep 6th, 2:50:15 PM - Successful\n\n✅ Transfer to FATIHA FEYIKEMI AD... -₦100.00\n   Sep 6th, 9:17:18 AM - Successful\n\n📱 Airtime Purchase -₦200.00\n   Sep 5th, 3:22:45 PM - Successful');
    }
});

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    const currentPage = document.querySelector('.page.active');
    
    switch(e.key) {
        case 'ArrowLeft':
            // Navigate to previous page
            if (currentPage.id !== 'login-page') {
                const navItems = Array.from(document.querySelectorAll('.nav-item'));
                const currentNav = document.querySelector('.nav-item.active');
                const currentIndex = navItems.indexOf(currentNav);
                
                if (currentIndex > 0) {
                    navItems[currentIndex - 1].click();
                }
            }
            break;
            
        case 'ArrowRight':
            // Navigate to next page
            if (currentPage.id !== 'login-page') {
                const navItems = Array.from(document.querySelectorAll('.nav-item'));
                const currentNav = document.querySelector('.nav-item.active');
                const currentIndex = navItems.indexOf(currentNav);
                
                if (currentIndex < navItems.length - 1) {
                    navItems[currentIndex + 1].click();
                }
            }
            break;
            
        case 'Escape':
            // Go back to home page
            if (currentPage.id !== 'login-page' && currentPage.id !== 'home-page') {
                document.querySelector('[data-page="home"]').click();
            }
            break;
    }
});

// Add pull-to-refresh simulation
let startY = 0;
let currentY = 0;
let isPullActive = false;

document.addEventListener('touchstart', function(e) {
    startY = e.touches[0].clientY;
    if (window.scrollY === 0) {
        isPullActive = true;
    }
});

document.addEventListener('touchmove', function(e) {
    if (!isPullActive) return;
    
    currentY = e.touches[0].clientY;
    const diffY = currentY - startY;
    
    if (diffY > 100 && window.scrollY === 0) {
        // Show pull-to-refresh indicator
        document.body.style.paddingTop = '10px';
        document.body.style.background = 'linear-gradient(to bottom, #00d4aa, #1a1a1a)';
    }
});

document.addEventListener('touchend', function(e) {
    if (!isPullActive) return;
    
    const diffY = currentY - startY;
    
    if (diffY > 100) {
        // Simulate refresh
        setTimeout(() => {
            alert('Page refreshed! Your balance and data are up to date.');
            document.body.style.paddingTop = '0';
            document.body.style.background = '#1a1a1a';
        }, 500);
    } else {
        document.body.style.paddingTop = '0';
        document.body.style.background = '#1a1a1a';
    }
    
    isPullActive = false;
});

// Handle card preview interaction
document.addEventListener('click', function(e) {
    if (e.target.closest('.card-preview')) {
        const cardPreview = e.target.closest('.card-preview');
        
        // Add flip animation effect
        cardPreview.style.transform = 'rotateY(10deg)';
        setTimeout(() => {
            cardPreview.style.transform = 'rotateY(0deg)';
        }, 300);
        
        alert('OPay Verve Card\n\n✨ Free application and usage\n💰 Up to 10% cashback\n🎯 15% annual interest on spending\n🌉 Unique Nigerian landmarks design\n\nApply now with 20% discount!');
    }
});

// Add notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        max-width: 300px;
        padding: 15px;
        border-radius: 8px;
        color: white;
        font-size: 14px;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        ${type === 'success' ? 'background: #00d4aa;' : 
          type === 'error' ? 'background: #ef4444;' : 
          'background: #3b82f6;'}
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Slide out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add periodic notifications for engagement
setInterval(() => {
    if (Math.random() > 0.98 && document.querySelector('.page.active').id === 'home-page') {
        const notifications = [
            'Your OWealth is earning daily returns! 💰',
            'Complete a transaction to earn Friday Bonus! 🎉',
            'New cashback offers available in Rewards! 🎁',
            'Your account security score: 95% 🛡️'
        ];
        
        const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
        showNotification(randomNotification, 'success');
    }
}, 15000); // Check every 15 seconds

// Handle terms and conditions checkbox
document.addEventListener('change', function(e) {
    if (e.target.id === 'terms') {
        const getCardBtn = document.querySelector('.get-card-btn');
        if (e.target.checked) {
            getCardBtn.style.opacity = '1';
            getCardBtn.disabled = false;
        } else {
            getCardBtn.style.opacity = '0.5';
            getCardBtn.disabled = true;
        }
    }
});

// Add Easter egg for multiple taps on logo
let logoTapCount = 0;
document.addEventListener('click', function(e) {
    if (e.target.closest('.logo') && document.getElementById('login-page').classList.contains('active')) {
        logoTapCount++;
        
        if (logoTapCount === 7) {
            document.body.style.animation = 'rainbow 2s infinite';
            showNotification('🌈 Rainbow mode activated! You found the Easter egg!', 'success');
            
            setTimeout(() => {
                document.body.style.animation = 'none';
                logoTapCount = 0;
            }, 5000);
        }
    }
});

// Add rainbow animation for Easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Initialize tooltips for better UX
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[title]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = this.title;
            tooltip.style.cssText = `
                position: absolute;
                background: #2a2a2a;
                color: white;
                padding: 5px 10px;
                border-radius: 4px;
                font-size: 12px;
                z-index: 1000;
                pointer-events: none;
                white-space: nowrap;
            `;
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + 'px';
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 5) + 'px';
            
            this.tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this.tooltip) {
                document.body.removeChild(this.tooltip);
                this.tooltip = null;
            }
        });
    });
}

// Initialize the app with all features
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 OPay Mobile App initialized successfully!');
    console.log('Features loaded:');
    console.log('✅ 6-digit password authentication');
    console.log('✅ Multi-page navigation');
    console.log('✅ Interactive UI elements');
    console.log('✅ Touch/swipe gestures');
    console.log('✅ Pull-to-refresh');
    console.log('✅ Keyboard navigation');
    console.log('✅ Notification system');
    console.log('✅ Loading states');
    console.log('✅ Error handling');
    console.log('🎉 Ready for use!');
    
    initializeTooltips();
});

// Export functions for potential external use
window.OPayApp = {
    showNotification,
    simulateNetworkDelay,
    addLoadingState
};