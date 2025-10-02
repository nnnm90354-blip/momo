// Check if user is logged in
function checkAdminAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (!isLoggedIn) {
        window.location.href = 'admin-login.html';
        return false;
    }
    return true;
}

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication first
    if (!checkAdminAuth()) return;

    // Load dashboard stats
    loadDashboardStats();
    // Load notifications
    loadNotifications();
    // Load pending deposits
    loadPendingDeposits();
    // Load users
    loadUsers();
    // Setup reward form
    setupRewardForm();
    // Setup modal handlers
    setupModalHandlers();
    // Setup user management
    setupUserManagement();
    // Setup messaging system
    setupMessagingSystem();
    // Setup activity tabs
    setupActivityTabs();

    // Setup logout button
    document.querySelector('.logout-btn').addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('adminLoggedIn');
        window.location.href = 'admin-login.html';
    });

    // Setup notification filters
    setupNotificationFilters();
});

// Load Dashboard Stats
function loadDashboardStats() {
    // Mock stats data
    const stats = {
        totalUsers: 150,
        totalDeposits: 50000,
        activeUsers: 75,
        successRate: 92
    };

    // Update stats in UI
    document.getElementById('total-users').textContent = stats.totalUsers;
    document.getElementById('total-deposits').textContent = stats.totalDeposits.toLocaleString('ar-EG');
    document.getElementById('active-users').textContent = stats.activeUsers;
    document.getElementById('success-rate').textContent = `${stats.successRate}%`;

    // Here you would typically also initialize charts
    // For now we'll just show mock data
}

// Load Notifications
function loadNotifications() {
    const notifications = [
        {
            type: 'system',
            title: 'تحديث النظام',
            message: 'تم تحديث النظام بنجاح إلى الإصدار الجديد',
            time: '3 دقائق'
        },
        {
            type: 'users',
            title: 'مستخدم جديد',
            message: 'قام أحمد محمد بالتسجيل في المنصة',
            time: '10 دقائق'
        },
        {
            type: 'security',
            title: 'تنبيه أمني',
            message: 'تم تسجيل محاولة دخول غير ناجحة',
            time: '15 دقيقة'
        }
    ];

    const notificationsList = document.getElementById('notifications-list');
    notificationsList.innerHTML = notifications.map(notification => `
        <div class="notification-item" data-type="${notification.type}">
            <div class="notification-icon ${notification.type}">
                ${getNotificationIcon(notification.type)}
            </div>
            <div class="notification-content">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
            </div>
            <div class="notification-time">${notification.time}</div>
        </div>
    `).join('');
}

// Get Notification Icon
function getNotificationIcon(type) {
    const icons = {
        system: '🔄',
        users: '👤',
        security: '🔒'
    };
    return icons[type] || '📝';
}

// Setup Notification Filters
function setupNotificationFilters() {
    const filterButtons = document.querySelectorAll('.notification-filters .filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter notifications
            const filter = button.dataset.filter;
            const notifications = document.querySelectorAll('.notification-item');
            
            notifications.forEach(notification => {
                if (filter === 'all' || notification.dataset.type === filter) {
                    notification.style.display = 'grid';
                } else {
                    notification.style.display = 'none';
                }
            });
        });
    });
}

// Export Stats
function exportStats() {
    showMessage('جاري تصدير التقارير...', 'info');
    // Here you would typically generate and download reports
    setTimeout(() => {
        showMessage('تم تصدير التقارير بنجاح', 'success');
    }, 1500);
}

// Show System Status
function showSystemStatus() {
    const status = {
        serverStatus: 'متصل',
        lastBackup: '2025-10-02 10:00',
        activeConnections: 45,
        systemLoad: '32%'
    };

    const modalContent = `
        <h3>حالة النظام</h3>
        <div class="system-status">
            <p>حالة الخادم: <span class="status-badge">${status.serverStatus}</span></p>
            <p>آخر نسخة احتياطية: ${status.lastBackup}</p>
            <p>الاتصالات النشطة: ${status.activeConnections}</p>
            <p>تحميل النظام: ${status.systemLoad}</p>
        </div>
    `;

    // Here you would typically show this in a modal
    showMessage('النظام يعمل بشكل طبيعي', 'success');
}

// Mock data - In real app, this would come from a server
const mockDeposits = [
    {
        id: 1,
        userId: 1,
        username: 'أحمد محمد',
        amount: 5000,
        date: '2025-10-02',
        receipt: 'images/receipt-1.jpg',
        status: 'pending',
        bankInfo: {
            bank: 'بنك مصر',
            accountNumber: '123456789'
        }
    },
    {
        id: 2,
        userId: 2,
        username: 'محمود علي',
        amount: 10000,
        date: '2025-10-02',
        receipt: 'images/receipt-2.jpg',
        status: 'pending',
        bankInfo: {
            bank: 'البنك الأهلي المصري',
            accountNumber: '987654321'
        }
    }
];

const mockUsers = [
    {
        id: 1,
        username: 'أحمد محمد',
        email: 'ahmed@example.com',
        balance: 1000,
        status: 'active',
        joinDate: '2025-09-15',
        lastLogin: '2025-10-02',
        trades: [
            { type: 'gold', amount: 500, date: '2025-10-01', profit: 25 },
            { type: 'silver', amount: 1000, date: '2025-10-02', profit: -15 }
        ],
        deposits: [
            { amount: 1000, date: '2025-09-15', status: 'approved' }
        ],
        withdrawals: []
    },
    {
        id: 2,
        username: 'محمود علي',
        email: 'mahmoud@example.com',
        balance: 5000,
        status: 'active',
        joinDate: '2025-09-20',
        lastLogin: '2025-10-02',
        trades: [
            { type: 'crypto', amount: 2000, date: '2025-09-25', profit: 150 }
        ],
        deposits: [
            { amount: 5000, date: '2025-09-20', status: 'approved' }
        ],
        withdrawals: [
            { amount: 1000, date: '2025-10-01', status: 'pending' }
        ]
    }
];

// Load Pending Deposits
function loadPendingDeposits() {
    const depositsList = document.querySelector('.deposits-list');
    const pendingDeposits = mockDeposits.filter(d => d.status === 'pending');
    
    depositsList.innerHTML = pendingDeposits.map(deposit => `
        <div class="deposit-item" data-id="${deposit.id}">
            <img src="${deposit.receipt}" alt="إيصال" onclick="showDepositDetails(${deposit.id})">
            <div class="deposit-info">
                <strong>${deposit.username}</strong>
                <span>${deposit.amount} جنيه</span>
                <span>${new Date(deposit.date).toLocaleDateString('ar-EG')}</span>
            </div>
            <span class="status-badge status-${deposit.status}">قيد المراجعة</span>
        </div>
    `).join('');
}

// Load Users
function loadUsers() {
    const usersList = document.querySelector('.users-list');
    const userSelect = document.getElementById('user-select');
    
    // Populate users list
    usersList.innerHTML = mockUsers.map(user => `
        <div class="user-item" data-id="${user.id}" data-status="${user.status}">
            <div class="user-info">
                <div class="user-primary-info">
                    <strong>${user.username}</strong>
                    <span class="user-email">${user.email}</span>
                </div>
                <div class="user-secondary-info">
                    <span class="user-balance">الرصيد: ${user.balance} جنيه</span>
                    <span class="user-status status-${user.status}">${getUserStatusText(user.status)}</span>
                    <span class="user-join-date">منذ ${getTimeSince(user.joinDate)}</span>
                </div>
                <div class="user-stats">
                    <div class="stat">
                        <span class="stat-label">عدد الصفقات</span>
                        <span class="stat-value">${user.trades.length}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">الإيداعات</span>
                        <span class="stat-value">${user.deposits.length}</span>
                    </div>
                    <div class="stat">
                        <span class="stat-label">السحوبات</span>
                        <span class="stat-value">${user.withdrawals.length}</span>
                    </div>
                </div>
            </div>
            <div class="user-actions">
                <button class="action-btn view-btn" onclick="showUserDetails(${user.id})">عرض التفاصيل</button>
                <button class="action-btn message-btn" onclick="showMessageForm(${user.id})">إرسال رسالة</button>
                <button class="submit-btn" onclick="showRewardForm(${user.id})">إرسال مكافأة</button>
            </div>
        </div>
    `).join('');
    
    // Populate select dropdown
    const userOptions = mockUsers.map(user => 
        `<option value="${user.id}">${user.username} - ${user.email}</option>`
    ).join('');
    userSelect.innerHTML = '<option value="all">جميع المستخدمين</option>' + userOptions;
}

// Setup Reward Form
function setupRewardForm() {
    const rewardForm = document.getElementById('reward-form');
    const rewardType = document.getElementById('reward-type');
    const amountGroup = document.getElementById('reward-amount-group');
    
    rewardType.addEventListener('change', () => {
        amountGroup.style.display = rewardType.value === 'reward' ? 'block' : 'none';
    });
    
    rewardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = {
            type: rewardType.value,
            userId: document.getElementById('user-select').value,
            amount: document.getElementById('reward-amount').value,
            message: document.getElementById('reward-message').value
        };
        
        // Send reward/congratulation
        sendReward(formData);
    });
}

// Show Deposit Details
function showDepositDetails(depositId) {
    const deposit = mockDeposits.find(d => d.id === depositId);
    const modal = document.getElementById('deposit-review-modal');
    
    document.getElementById('deposit-user').textContent = deposit.username;
    document.getElementById('deposit-amount').textContent = deposit.amount;
    document.getElementById('deposit-date').textContent = new Date(deposit.date).toLocaleDateString('ar-EG');
    document.getElementById('receipt-image').src = deposit.receipt;
    
    modal.classList.add('show');
    
    // Setup approval/rejection handlers
    document.getElementById('approve-deposit').onclick = () => handleDeposit(depositId, 'approve');
    document.getElementById('reject-deposit').onclick = () => handleDeposit(depositId, 'reject');
}

// Handle Deposit Approval/Rejection
function handleDeposit(depositId, action) {
    const deposit = mockDeposits.find(d => d.id === depositId);
    const user = mockUsers.find(u => u.id === deposit.userId);
    
    if (action === 'approve') {
        // Update user balance
        user.balance += deposit.amount;
        deposit.status = 'approved';
        showMessage('تم الموافقة على الإيداع وإضافة الرصيد للمستخدم', 'success');
    } else {
        deposit.status = 'rejected';
        showMessage('تم رفض الإيداع', 'error');
    }
    
    // Reload deposits list
    loadPendingDeposits();
    // Reload users list to update balances
    loadUsers();
    // Hide modal
    document.getElementById('deposit-review-modal').classList.remove('show');
}

// Send Reward/Congratulation
function sendReward(data) {
    const message = data.type === 'reward' 
        ? `تم إرسال مكافأة بقيمة ${data.amount} جنيه` 
        : 'تم إرسال التهنئة';
    
    if (data.type === 'reward' && data.userId !== 'all') {
        const user = mockUsers.find(u => u.id === parseInt(data.userId));
        user.balance += parseInt(data.amount);
        loadUsers(); // Reload users list to update balances
    }
    
    showMessage(message, 'success');
    document.getElementById('reward-form').reset();
}

// Setup Modal Handlers
function setupModalHandlers() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.closest('.modal').classList.remove('show');
        });
    });
    
    window.addEventListener('click', (e) => {
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    });
}

// User Management Functions
function setupUserManagement() {
    const searchInput = document.getElementById('user-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        filterUsers(searchTerm);
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterUsersByStatus(button.dataset.filter);
        });
    });

    // Setup user action buttons
    setupUserActions();
}

function filterUsers(searchTerm) {
    const users = document.querySelectorAll('.user-item');
    users.forEach(user => {
        const userName = user.querySelector('strong').textContent.toLowerCase();
        user.style.display = userName.includes(searchTerm) ? 'grid' : 'none';
    });
}

function filterUsersByStatus(status) {
    const users = document.querySelectorAll('.user-item');
    users.forEach(user => {
        if (status === 'all' || user.dataset.status === status) {
            user.style.display = 'grid';
        } else {
            user.style.display = 'none';
        }
    });
}

function setupUserActions() {
    const actionButtons = {
        suspend: document.querySelector('.suspend-btn'),
        activate: document.querySelector('.activate-btn'),
        delete: document.querySelector('.delete-btn')
    };

    actionButtons.suspend.addEventListener('click', () => handleUserAction('suspend'));
    actionButtons.activate.addEventListener('click', () => handleUserAction('activate'));
    actionButtons.delete.addEventListener('click', () => handleUserAction('delete'));
}

function handleUserAction(action) {
    const userId = document.querySelector('#user-details-modal').dataset.userId;
    const actionMessages = {
        suspend: 'تم إيقاف الحساب بنجاح',
        activate: 'تم تفعيل الحساب بنجاح',
        delete: 'تم حذف الحساب بنجاح'
    };

    // Here you would typically make an API call to perform the action
    showMessage(actionMessages[action], 'success');
    document.getElementById('user-details-modal').classList.remove('show');
    loadUsers(); // Reload users list
}

// Activity Tabs
function setupActivityTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            loadActivityContent(button.dataset.tab);
        });
    });
}

function loadActivityContent(tab) {
    const activityContent = document.querySelector('.activity-content');
    // Here you would typically load content based on the selected tab
    const mockContent = {
        trades: '<div class="activity-item">تداول الذهب - 5000 جنيه</div>',
        deposits: '<div class="activity-item">إيداع - 10000 جنيه</div>',
        withdrawals: '<div class="activity-item">سحب - 2000 جنيه</div>'
    };
    
    activityContent.innerHTML = mockContent[tab];
}

// Messaging System
function setupMessagingSystem() {
    const broadcastForm = document.getElementById('broadcast-form');
    const templateButtons = document.querySelectorAll('.use-template-btn');
    
    broadcastForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const messageType = document.getElementById('message-type').value;
        const messageAudience = document.getElementById('message-audience').value;
        const messageContent = document.getElementById('message-content').value;
        
        sendBroadcastMessage({
            type: messageType,
            audience: messageAudience,
            content: messageContent
        });
    });
    
    templateButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const template = e.target.closest('.template-item');
            document.getElementById('message-content').value = template.querySelector('p').textContent;
        });
    });
}

function sendBroadcastMessage(message) {
    // Here you would typically make an API call to send the message
    showMessage('تم إرسال الرسالة بنجاح', 'success');
    document.getElementById('broadcast-form').reset();
}

// Helper Functions
function getUserStatusText(status) {
    const statusMap = {
        'active': 'نشط',
        'suspended': 'موقوف',
        'pending': 'قيد المراجعة',
        'blocked': 'محظور'
    };
    return statusMap[status] || status;
}

function getTimeSince(date) {
    const now = new Date();
    const then = new Date(date);
    const diff = Math.floor((now - then) / (1000 * 60 * 60 * 24));
    
    if (diff === 0) return 'اليوم';
    if (diff === 1) return 'أمس';
    if (diff < 30) return `${diff} يوم`;
    if (diff < 365) return `${Math.floor(diff / 30)} شهر`;
    return `${Math.floor(diff / 365)} سنة`;
}

function showUserDetails(userId) {
    const user = mockUsers.find(u => u.id === userId);
    const modal = document.getElementById('user-details-modal');
    modal.dataset.userId = userId;
    
    // Update user info
    document.getElementById('user-name').textContent = user.username;
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('user-status').textContent = getUserStatusText(user.status);
    document.getElementById('user-status').className = `status-badge status-${user.status}`;
    document.getElementById('user-join-date').textContent = new Date(user.joinDate).toLocaleDateString('ar-EG');
    document.getElementById('user-balance').textContent = `${user.balance} جنيه`;
    
    // Load initial activity tab
    loadActivityContent('trades', user);
    
    modal.classList.add('show');
}

function showMessageForm(userId) {
    const user = mockUsers.find(u => u.id === userId);
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.closest('.modal').remove()">&times;</span>
            <h3>إرسال رسالة إلى ${user.username}</h3>
            <form id="message-form" onsubmit="sendUserMessage(event, ${userId})">
                <div class="form-group">
                    <label>نوع الرسالة</label>
                    <select id="message-type" required>
                        <option value="notification">إشعار</option>
                        <option value="warning">تحذير</option>
                        <option value="support">دعم فني</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>الرسالة</label>
                    <textarea id="message-content" rows="4" required></textarea>
                </div>
                <div class="buttons">
                    <button type="submit" class="submit-btn">إرسال</button>
                    <button type="button" class="cancel-btn" onclick="this.closest('.modal').remove()">إلغاء</button>
                </div>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
}

function sendUserMessage(event, userId) {
    event.preventDefault();
    const type = document.getElementById('message-type').value;
    const content = document.getElementById('message-content').value;
    
    // Here you would typically send the message via API
    showMessage('تم إرسال الرسالة بنجاح', 'success');
    event.target.closest('.modal').remove();
}

// Show Message Helper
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