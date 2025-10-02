// Global Variables
let currentAsset = 'BTCUSD';
let currentPeriod = '1D';
let currentAmount = 0;
let accountNumber = '01281512613';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    // Load and display client information
    loadClientInfo();

    // Initialize TradingView Chart
    new TradingView.widget({
        "width": "100%",
        "height": "100%",
        "symbol": "BITSTAMP:BTCUSD",
        "interval": "D",
        "timezone": "Africa/Cairo",
        "theme": document.documentElement.getAttribute('data-theme') === 'dark' ? "dark" : "light",
        "style": "1",
        "locale": "ar",
        "toolbar_bg": "#f1f3f6",
        "enable_publishing": false,
        "hide_side_toolbar": false,
        "allow_symbol_change": true,
        "container_id": "tradingview_chart"
    });

    // Initialize Chart Filters
    setupChartFilters();
    
    // Initialize Trading Cards
    setupTradingCards();
    
    // Initialize Upload Area
    setupUploadArea();
    
    // Initialize Modals
    setupModals();

    // Update market stats periodically
    updateMarketStats();
    setInterval(updateMarketStats, 30000); // Update every 30 seconds
});
    
    // Trading Elements
    const tradeType = document.getElementById('trade-type');
    const tradeAmount = document.getElementById('trade-amount');
    const amountButtons = document.querySelectorAll('.amount-btn');
    
    // Event Listeners for Modals
    depositBtn.addEventListener('click', (e) => {
        e.preventDefault();
        depositModal.classList.add('show');
    });

    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            depositModal.classList.remove('show');
            confirmationModal.classList.remove('show');
        });
    });

    // Handle File Upload
    uploadBtn.addEventListener('click', () => {
        if (receiptUpload.files.length > 0) {
            // Here you would typically upload the file to a server
            showMessage('تم رفع الإيصال بنجاح! سيتم مراجعة الإيداع وإضافة الرصيد قريباً.', 'success');
            depositModal.classList.remove('show');
        } else {
            showMessage('الرجاء اختيار صورة الإيصال أولاً', 'error');
        }
    });

    // Handle Trading Amounts
    amountButtons.forEach(button => {
        button.addEventListener('click', () => {
            const amount = button.getAttribute('data-amount');
            const type = button.closest('.trading-card').getAttribute('data-type');
            
            // Always show deposit modal first
            showDepositModal(amount, type);
        });
    });

    // Initialize Notifications
    initializeNotifications();

    // Handle Trade Confirmation
    confirmTradeBtn.addEventListener('click', () => {
        const amount = parseInt(tradeAmount.textContent);
        // Here you would typically send the trade to a server
        showMessage('تم تنفيذ عملية التداول بنجاح!', 'success');
        confirmationModal.classList.remove('show');
        updateBalance(-amount); // Deduct the amount from balance
    });

    cancelTradeBtn.addEventListener('click', () => {
        confirmationModal.classList.remove('show');
    });
});

// Client Information Functions
function loadClientInfo() {
    // In a real application, this would be fetched from a server
    // For now, we'll use localStorage to simulate stored data
    let clientInfo = JSON.parse(localStorage.getItem('clientInfo'));
    
    // If no client info exists, create some dummy data (for demo purposes)
    if (!clientInfo) {
        clientInfo = {
            name: 'مستخدم افتراضي',
            phone: '01234567890',
            email: 'user@example.com',
            balance: 0
        };
        localStorage.setItem('clientInfo', JSON.stringify(clientInfo));
    }

    // Update the DOM with client information
    document.getElementById('client-name').textContent = clientInfo.name;
    document.getElementById('client-phone').textContent = clientInfo.phone;
    document.getElementById('client-email').textContent = clientInfo.email;
    document.getElementById('client-balance').textContent = clientInfo.balance + ' جنيه';
    
    // Also update the balance card
    document.querySelector('.balance-amount').textContent = clientInfo.balance + ' جنيه';
}

function updateClientBalance(amount) {
    let clientInfo = JSON.parse(localStorage.getItem('clientInfo'));
    clientInfo.balance = Math.max(0, parseInt(clientInfo.balance) + amount);
    localStorage.setItem('clientInfo', JSON.stringify(clientInfo));
    
    // Update displays
    document.getElementById('client-balance').textContent = clientInfo.balance + ' جنيه';
    document.querySelector('.balance-amount').textContent = clientInfo.balance + ' جنيه';
}

// Deposit and Withdraw Functions
function setupDepositWithdraw() {
    const depositBtn = document.getElementById('deposit-btn');
    const withdrawBtn = document.getElementById('withdraw-btn');
    const depositModal = document.getElementById('deposit-modal');
    const withdrawModal = document.getElementById('withdraw-modal');
    const withdrawForm = document.getElementById('withdraw-form');

    // Setup Deposit Button
    depositBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const transferInfo = `
            <div class="deposit-info">
                <h3>معلومات التحويل</h3>
                <div class="transfer-number">
                    <p>رقم التحويل:</p>
                    <div class="number-container">
                        <span id="transfer-number">01281512613</span>
                        <button onclick="copyNumber('01281512613')" class="copy-btn">نسخ</button>
                    </div>
                </div>
                <p class="note">قم بتحويل المبلغ المطلوب على هذا الرقم</p>
            </div>
        `;
        
        const modal = document.createElement('div');
        modal.className = 'modal show';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal" onclick="this.closest('.modal').remove()">&times;</span>
                ${transferInfo}
            </div>
        `;
        document.body.appendChild(modal);
    });

    // Setup Withdraw Button
    withdrawBtn.addEventListener('click', (e) => {
        e.preventDefault();
        withdrawModal.classList.add('show');
    });

    // Setup Withdraw Form
    withdrawForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('withdraw-name').value;
        const phone = document.getElementById('withdraw-phone').value;
        const amount = document.getElementById('withdraw-amount').value;

        if (name && phone && amount) {
            showMessage('تم تقديم طلب السحب بنجاح', 'success');
            withdrawModal.classList.remove('show');
            withdrawForm.reset();
        }
    });

    // Setup Close Buttons
    document.querySelectorAll('.close-modal').forEach(button => {
        button.addEventListener('click', () => {
            button.closest('.modal').classList.remove('show');
        });
    });
}

function copyNumber(number) {
    navigator.clipboard.writeText(number).then(() => {
        showMessage('تم نسخ الرقم بنجاح', 'success');
    }).catch(() => {
        showMessage('فشل نسخ الرقم', 'error');
    });
}

// Helper Functions
function getTradeTypeName(type) {
    const types = {
        'gold': 'الذهب',
        'silver': 'الفضة',
        'crypto': 'العملات الرقمية',
        'oil': 'النفط'
    };
    return types[type] || type;
}

function updateBalance(change) {
    updateClientBalance(change);
}

function showDepositModal(requiredAmount, type) {
    depositModal.classList.add('show');
    const message = `
        <div class="deposit-requirement">
            <div class="deposit-header">
                <span class="deposit-icon">💰</span>
                <h3>تفاصيل التداول</h3>
            </div>
            <div class="deposit-details">
                <p>نوع التداول: <strong>${getTradeTypeName(type)}</strong></p>
                <p>المبلغ المطلوب: <strong>${requiredAmount} جنيه</strong></p>
                <div class="transfer-info">
                    <p>رقم التحويل:</p>
                    <div class="copy-section">
                        <strong id="transfer-number">01281512613</strong>
                        <button class="copy-btn" onclick="copyTransferNumber()">نسخ</button>
                    </div>
                </div>
                <div class="steps-section">
                    <h4>خطوات الإيداع:</h4>
                    <ol>
                        <li>قم بتحويل المبلغ إلى الرقم المذكور أعلاه</li>
                        <li>احتفظ بصورة إيصال التحويل</li>
                        <li>ارفع صورة الإيصال أدناه للمراجعة</li>
                        <li>انتظر موافقة المدير لبدء التداول</li>
                    </ol>
                </div>
            </div>
            <div class="upload-section">
                <label for="receipt-upload" class="upload-label">
                    <span class="upload-icon">📎</span>
                    <span>اختر صورة الإيصال</span>
                </label>
            </div>
        </div>
    `;
    document.querySelector('.deposit-info').innerHTML = message;
}

function copyTransferNumber() {
    const transferNumber = document.getElementById('transfer-number').textContent;
    navigator.clipboard.writeText(transferNumber)
        .then(() => {
            showMessage('تم نسخ رقم التحويل بنجاح!', 'success');
        })
        .catch(() => {
            showMessage('حدث خطأ أثناء نسخ الرقم', 'error');
        });
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `message-${type}`, 'animate-message');
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.classList.add('fade-out');
        setTimeout(() => messageDiv.remove(), 500);
    }, 3000);
}

function initializeNotifications() {
    const notificationsSection = document.getElementById('notifications');
    
    // Check for new notifications every 30 seconds
    setInterval(() => {
        // In a real app, this would be an API call
        checkNotifications();
    }, 30000);

    function checkNotifications() {
        // Mock notification data - In real app, this would come from server
        const mockNotifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        
        if (mockNotifications.length > 0) {
            notificationsSection.innerHTML = mockNotifications.map(notification => `
                <div class="notification ${notification.type}-notification">
                    <div class="notification-content">
                        ${notification.message}
                        ${notification.type === 'reward' ? 
                            `<div class="reward-amount">+ ${notification.amount} جنيه</div>` : 
                            ''}
                    </div>
                    <button class="close-notification" onclick="dismissNotification(${notification.id})">×</button>
                </div>
            `).join('');
        }
    }
}

function dismissNotification(id) {
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    const updatedNotifications = notifications.filter(n => n.id !== id);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
    document.querySelector(`[data-notification-id="${id}"]`)?.remove();
}