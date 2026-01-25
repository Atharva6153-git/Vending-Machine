class VendingMachine {
    constructor() {
        this.balance = 0;
        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        // Page elements
        this.currencyPage = document.getElementById('currencyPage');
        this.productsPage = document.getElementById('productsPage');
        this.currencyInput = document.getElementById('currencyInput');
        this.addCurrencyBtn = document.getElementById('addCurrencyBtn');
        this.currentBalance = document.getElementById('currentBalance');
        this.navBalance = document.getElementById('navBalance');
        
        // Navigation elements
        this.navLinks = document.querySelectorAll('.nav-link');
        
        // Product elements
        this.purchaseBtns = document.querySelectorAll('.purchase-btn');
        
        // Modal elements
        this.purchaseModal = document.getElementById('purchaseModal');
        this.purchasedProduct = document.getElementById('purchasedProduct');
        this.amountPaid = document.getElementById('amountPaid');
        this.remainingBalance = document.getElementById('remainingBalance');
        this.continueShopping = document.getElementById('continueShopping');
        this.exitBtn = document.getElementById('exitBtn');
    }

    attachEventListeners() {
        // Currency input events
        this.addCurrencyBtn.addEventListener('click', () => this.addCurrency());
        this.currencyInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addCurrency();
            }
        });

        // Navigation smooth scrolling
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                this.scrollToProduct(targetId);
            });
        });

        // Purchase button events
        this.purchaseBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const product = e.target.getAttribute('data-product');
                const price = parseInt(e.target.getAttribute('data-price'));
                this.purchaseProduct(product, price);
            });
        });

        // Modal events
        this.continueShopping.addEventListener('click', () => this.closeModal());
        
        // Close modal when clicking outside
        this.purchaseModal.addEventListener('click', (e) => {
            if (e.target === this.purchaseModal) {
                this.closeModal();
            }
        });

        // Keyboard events
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });

        // Exit button -> go back to opening page without losing balance
        if (this.exitBtn) {
            this.exitBtn.addEventListener('click', () => this.exitToHome());
        }
    }

    addCurrency() {
        const amount = parseFloat(this.currencyInput.value);
        
        if (isNaN(amount) || amount <= 0) {
            this.showError('Please enter a valid amount greater than 0');
            return;
        }

        this.balance += amount;
        this.updateBalanceDisplay();
        
        // Add visual feedback
        this.addCurrencyBtn.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
        this.addCurrencyBtn.textContent = 'Added!';
        
        setTimeout(() => {
            this.addCurrencyBtn.style.background = 'linear-gradient(45deg, #3498db, #2980b9)';
            this.addCurrencyBtn.textContent = 'Add Money';
        }, 1500);

        // Clear input and show success
        this.currencyInput.value = '';
        this.showSuccess(`₹${amount} added successfully!`);
        
        // Transition to products page after a short delay
        setTimeout(() => {
            this.showProductsPage();
        }, 2000);
    }

    showProductsPage() {
        this.currencyPage.classList.remove('active');
        this.productsPage.classList.add('active');
        
        // Add entrance animation
        this.productsPage.style.opacity = '0';
        this.productsPage.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            this.productsPage.style.transition = 'all 0.5s ease-out';
            this.productsPage.style.opacity = '1';
            this.productsPage.style.transform = 'translateY(0)';
        }, 100);
    }

    scrollToProduct(productId) {
        const productElement = document.getElementById(productId);
        if (productElement) {
            productElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Add highlight effect
            productElement.style.background = 'rgba(52, 152, 219, 0.1)';
            setTimeout(() => {
                productElement.style.background = '';
            }, 2000);
        }
    }

    purchaseProduct(product, price) {
        if (this.balance < price) {
            this.showError(`Insufficient balance! You need ₹${price - this.balance} more.`);
            return;
        }

        // Deduct price from balance
        this.balance -= price;
        this.updateBalanceDisplay();

        // Show purchase confirmation
        this.showPurchaseModal(product, price);
    }

    showPurchaseModal(product, price) {
        this.purchasedProduct.textContent = product;
        this.amountPaid.textContent = price;
        this.remainingBalance.textContent = this.balance.toFixed(2);
        
        this.purchaseModal.style.display = 'block';
        
        // Add purchase animation
        this.animatePurchase();
    }

    animatePurchase() {
        // Create confetti effect
        this.createConfetti();
        
        // Add success sound effect (visual feedback)
        const modal = this.purchaseModal.querySelector('.modal-content');
        modal.style.animation = 'purchaseSuccess 0.6s ease-out';
        
        setTimeout(() => {
            modal.style.animation = '';
        }, 600);
    }

    createConfetti() {
        const colors = ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                confetti.style.animation = 'confettiFall 3s linear forwards';
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 20);
        }
    }

    closeModal() {
        this.purchaseModal.style.display = 'none';
        
        // If balance is 0, go back to currency page
        if (this.balance <= 0) {
            setTimeout(() => {
                this.showCurrencyPage();
            }, 500);
        }
    }

    showCurrencyPage() {
        this.productsPage.classList.remove('active');
        this.currencyPage.classList.add('active');
        
        // Reset input
        this.currencyInput.value = '';
        this.currencyInput.focus();
    }

    exitToHome() {
        // Navigate back to the opening page without resetting the balance
        this.productsPage.classList.remove('active');
        this.currencyPage.classList.add('active');
        this.currentBalance.textContent = this.balance.toFixed(2);
        this.currencyInput.focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updateBalanceDisplay() {
        this.currentBalance.textContent = this.balance.toFixed(2);
        this.navBalance.textContent = this.balance.toFixed(2);
    }

    showError(message) {
        // Create error notification
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.background = '#e74c3c';
        notification.style.color = 'white';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '8px';
        notification.style.zIndex = '9999';
        notification.style.boxShadow = '0 4px 12px rgba(231, 76, 60, 0.3)';
        notification.style.animation = 'slideInRight 0.3s ease-out';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    showSuccess(message) {
        // Create success notification
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.background = '#27ae60';
        notification.style.color = 'white';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '8px';
        notification.style.zIndex = '9999';
        notification.style.boxShadow = '0 4px 12px rgba(39, 174, 96, 0.3)';
        notification.style.animation = 'slideInRight 0.3s ease-out';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Add CSS animations for notifications and confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
        }
    }
    
    @keyframes purchaseSuccess {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Initialize the vending machine when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new VendingMachine();
});

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to purchase buttons
    const purchaseButtons = document.querySelectorAll('.purchase-btn');
    
    purchaseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Add focus effects to input
    const currencyInput = document.getElementById('currencyInput');
    
    currencyInput.addEventListener('focus', () => {
        currencyInput.parentElement.style.borderColor = '#3498db';
        currencyInput.parentElement.style.boxShadow = '0 0 0 3px rgba(52, 152, 219, 0.1)';
    });
    
    currencyInput.addEventListener('blur', () => {
        currencyInput.parentElement.style.borderColor = '#e9ecef';
        currencyInput.parentElement.style.boxShadow = 'none';
    });
});