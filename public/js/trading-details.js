// Load user data from localStorage
document.addEventListener('DOMContentLoaded', () => {
    // Load user data
    loadUserData();
    
    // Setup modals and buttons
    setupDepositModal();
    setupTradingButtons();
    
    // Initialize real-time price updates
    initializePriceUpdates();
    
    // Setup copy buttons
    setupCopyButtons();
});

// Setup deposit modal
function setupDepositModal() {
    const depositBtn = document.getElementById('deposit-btn');
    const depositModal = document.getElementById('deposit-modal');
    const closeModal = document.querySelector('.close-modal');

    depositBtn.addEventListener('click', (e) => {
        e.preventDefault();
        depositModal.classList.add('show');
    });

    closeModal.addEventListener('click', () => {
        depositModal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === depositModal) {
            depositModal.classList.remove('show');
        }
    });
}

// Setup trading buttons
function setupTradingButtons() {
    const buttons = document.querySelectorAll('.amount-btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const amount = button.dataset.amount;
            showTradeConfirmation(amount);
        });
    });
}

// Load user data from localStorage
function loadUserData() {
    const userName = localStorage.getItem('userName');
    if (userName) {
        document.getElementById('userNameDisplay').textContent = userName;
    }
    
    updateBalance();
}

// Update user balance display
function updateBalance() {
    const balance = localStorage.getItem('balance') || '0';
    const balanceDisplay = document.getElementById('balanceDisplay');
    if (balanceDisplay) {
        balanceDisplay.textContent = `${balance} جنيه`;
    }
}

// Initialize real-time price updates
function initializePriceUpdates() {
    const assetType = document.body.dataset.assetType;
    if (!assetType) return;

    const priceDisplay = document.querySelector('.current-price');
    if (!priceDisplay) return;

    // التحديث كل 5 ثواني
    setInterval(() => {
        updateAssetPrice(assetType, priceDisplay);
    }, 5000);
}

// Update asset price
function updateAssetPrice(assetType, display) {
    // محاكاة تحديث الأسعار - في الواقع سيتم جلب البيانات من API
    const basePrice = {
        'gold': 1900,
        'silver': 24.50,
        'crypto': 45000,
        'oil': 75.30
    }[assetType] || 0;

    const change = (Math.random() - 0.5) * 2;
    const newPrice = (basePrice + change).toFixed(2);
    display.textContent = `${newPrice} دولار`;
    
    // تحديث اتجاه السعر
    display.classList.remove('price-up', 'price-down');
    display.classList.add(change > 0 ? 'price-up' : 'price-down');
}

// Show trade confirmation
function showTradeConfirmation(amount) {
    const modal = document.createElement('div');
    modal.className = 'modal show';
    
    // Get selected bank account
    const selectedAccount = getBankAccount();
    
    // Calculate fees and total
    const fees = calculateFees(amount);
    const total = amount + fees;
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.closest('.modal').remove()">&times;</span>
            <h2>تأكيد عملية التداول</h2>
            <div class="confirmation-details">
                <p>المبلغ المطلوب: ${amount} جنيه</p>
                <div class="transfer-details">
                    <h3>تفاصيل التحويل:</h3>
                    <p>البنك: ${selectedAccount.bank}</p>
                    <div class="account-number">
                        <span>رقم الحساب: ${selectedAccount.number}</span>
                        <button class="copy-btn" onclick="copyToClipboard('${selectedAccount.number}')">
                            <i class="fas fa-copy"></i> نسخ الرقم
                        </button>
                    </div>
                </div>
                <div class="buttons">
                    <button class="submit-btn" onclick="processTrading(${amount})">تم التحويل</button>
                    <button class="cancel-btn" onclick="this.closest('.modal').remove()">إلغاء</button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Process trading
function processTrading(amount) {
    const balance = parseInt(localStorage.getItem('balance') || '0');
    if (balance < amount) {
        showMessage('الرصيد غير كافي. يرجى الإيداع أولاً', 'error');
        document.querySelector('.modal').remove();
        document.getElementById('deposit-modal').classList.add('show');
        return;
    }

    // Here you would typically send the trade to your backend
    showMessage('جاري تنفيذ عملية التداول...', 'info');
    setTimeout(() => {
        showMessage('تم تنفيذ عملية التداول بنجاح!', 'success');
        document.querySelector('.modal').remove();
    }, 1500);
}

// Copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => {
            showMessage('تم نسخ الرقم بنجاح', 'success');
        })
        .catch(() => {
            showMessage('حدث خطأ أثناء نسخ الرقم', 'error');
        });
}

// Calculate trading fees
function calculateFees(amount) {
    return Math.ceil(amount * 0.02); // 2% fees
}

// Get bank account for transfer
function getBankAccount() {
    const bankAccounts = [
        { bank: 'بنك مصر', number: '123456789', swift: 'BMISEGCX' },
        { bank: 'البنك الأهلي المصري', number: '987654321', swift: 'NBEGEGCX' },
        { bank: 'بنك القاهرة', number: '456789123', swift: 'BCDIEGCX' }
    ];
    
    // Select least used account
    const usedAccounts = JSON.parse(localStorage.getItem('usedAccounts') || '{}');
    return bankAccounts.reduce((prev, curr) => {
        const prevCount = usedAccounts[prev.number] || 0;
        const currCount = usedAccounts[curr.number] || 0;
        return prevCount <= currCount ? prev : curr;
    });
}

// Setup copy buttons
function setupCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const text = e.target.closest('.account-details').querySelector('span').textContent;
            copyToClipboard(text);
        });
    });
}

// Show message helper
function showMessage(message, type, duration = 3000) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `message-${type}`, 'animate-message');
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.classList.add('fade-out');
        setTimeout(() => messageDiv.remove(), 500);
    }, duration);
}

// Update local storage after successful transfer
function updateTransferHistory(accountNumber) {
    const usedAccounts = JSON.parse(localStorage.getItem('usedAccounts') || '{}');
    usedAccounts[accountNumber] = (usedAccounts[accountNumber] || 0) + 1;
    localStorage.setItem('usedAccounts', JSON.stringify(usedAccounts));
}