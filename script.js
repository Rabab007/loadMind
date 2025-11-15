// ============================================
// Dummy Data
// ============================================

const dummyData = {
    upcomingTrips: [
        { id: 'TR001', driver: 'أحمد محمد', destination: 'الرياض', status: 'جاهزة', time: '08:00' },
        { id: 'TR002', driver: 'خالد علي', destination: 'جدة', status: 'جاهزة', time: '09:30' },
        { id: 'TR003', driver: 'سعد حسن', destination: 'الدمام', status: 'قيد التحميل', time: '10:15' },
        { id: 'TR004', driver: 'فهد عبدالله', destination: 'الطائف', status: 'جاهزة', time: '11:00' },
        { id: 'TR005', driver: 'محمد سالم', destination: 'أبها', status: 'قيد التحميل', time: '12:30' }
    ],
    fleet: [
        { id: 'F001', type: 'كبيرة', capacity: 20, status: 'متاحة', lastMaintenance: '2024-12-01' },
        { id: 'F002', type: 'متوسطة', capacity: 10, status: 'في رحلة', lastMaintenance: '2024-11-15' },
        { id: 'F003', type: 'صغيرة', capacity: 5, status: 'متاحة', lastMaintenance: '2024-12-10' },
        { id: 'F004', type: 'كبيرة', capacity: 20, status: 'تحت الصيانة', lastMaintenance: '2024-12-05' },
        { id: 'F005', type: 'متوسطة', capacity: 10, status: 'في رحلة', lastMaintenance: '2024-11-20' },
        { id: 'F006', type: 'صغيرة', capacity: 5, status: 'متاحة', lastMaintenance: '2024-12-08' }
    ],
    drivers: [
        { id: 'D001', name: 'أحمد محمد', idNumber: '1234567890', phone: '0501234567', trips: 45, rating: 4.8 },
        { id: 'D002', name: 'خالد علي', idNumber: '2345678901', phone: '0502345678', trips: 38, rating: 4.6 },
        { id: 'D003', name: 'سعد حسن', idNumber: '3456789012', phone: '0503456789', trips: 52, rating: 4.9 },
        { id: 'D004', name: 'فهد عبدالله', idNumber: '4567890123', phone: '0504567890', trips: 41, rating: 4.7 },
        { id: 'D005', name: 'محمد سالم', idNumber: '5678901234', phone: '0505678901', trips: 35, rating: 4.5 }
    ],
    orders: [
        { id: 'ORD001', customer: 'شركة ABC', pickup: 'الرياض - حي النرجس', dropoff: 'جدة - حي الزهراء', date: '2024-12-15', status: 'قيد التخطيط' },
        { id: 'ORD002', customer: 'شركة XYZ', pickup: 'الدمام - حي الفيصلية', dropoff: 'الرياض - حي العليا', date: '2024-12-14', status: 'في الطريق' },
        { id: 'ORD003', customer: 'شركة DEF', pickup: 'جدة - حي الصفا', dropoff: 'الطائف - حي الشهداء', date: '2024-12-13', status: 'تم التسليم' },
        { id: 'ORD004', customer: 'شركة GHI', pickup: 'الرياض - حي المطار', dropoff: 'الدمام - حي الكورنيش', date: '2024-12-12', status: 'متأخر' },
        { id: 'ORD005', customer: 'شركة JKL', pickup: 'أبها - حي النهضة', dropoff: 'جدة - حي الروابي', date: '2024-12-11', status: 'في الطريق' }
    ],
    notifications: [
        { id: 1, title: 'تأخير في الرحلة TR002', time: 'منذ 5 دقائق', type: 'تأخير', severity: 'important', read: false },
        { id: 2, title: 'صيانة مطلوبة للشاحنة F004', time: 'منذ ساعة', type: 'صيانة', severity: 'medium', read: false },
        { id: 3, title: 'طلب جديد ORD006', time: 'منذ ساعتين', type: 'طلب جديد', severity: 'normal', read: false },
        { id: 4, title: 'تحديث حالة الرحلة TR001', time: 'منذ 3 ساعات', type: 'تحديث', severity: 'normal', read: true },
        { id: 5, title: 'تقرير الأداء الشهري جاهز', time: 'منذ يوم', type: 'تقرير', severity: 'normal', read: true }
    ],
    activityLog: [
        { user: 'المدير العام', action: 'إنشاء طلب', time: '2024-12-15 10:30', details: 'تم إنشاء الطلب ORD001' },
        { user: 'مشرف الأسطول', action: 'تعديل شاحنة', time: '2024-12-15 09:15', details: 'تم تحديث حالة الشاحنة F002' },
        { user: 'المدير العام', action: 'تحديث حالة رحلة', time: '2024-12-14 16:45', details: 'تم تحديث حالة الرحلة TR003' },
        { user: 'موظف دعم', action: 'إنشاء طلب', time: '2024-12-14 14:20', details: 'تم إنشاء الطلب ORD002' },
        { user: 'مشرف الأسطول', action: 'تعديل شاحنة', time: '2024-12-14 11:00', details: 'تم تحديث صيانة الشاحنة F001' }
    ],
    conversations: [
        { id: 'C001', name: 'السائق ١ - أحمد محمد', active: true },
        { id: 'C002', name: 'السائق ٢ - خالد علي', active: false },
        { id: 'C003', name: 'السائق ٣ - سعد حسن', active: false },
        { id: 'C004', name: 'السائق ٤ - فهد عبدالله', active: false }
    ],
    chatMessages: {
        'C001': [
            { text: 'مرحباً، متى سأحصل على تفاصيل الرحلة القادمة؟', time: '10:30', outgoing: false },
            { text: 'مرحباً أحمد، ستصلك التفاصيل خلال ساعة', time: '10:32', outgoing: true }
        ],
        'C002': [],
        'C003': [],
        'C004': []
    },
    mapTrips: [
        { id: 'TR001', driver: 'أحمد محمد', destination: 'الرياض', status: 'في الطريق', progress: 65 },
        { id: 'TR002', driver: 'خالد علي', destination: 'جدة', status: 'في الطريق', progress: 40 },
        { id: 'TR003', driver: 'سعد حسن', destination: 'الدمام', status: 'قيد التحميل', progress: 20 },
        { id: 'TR004', driver: 'فهد عبدالله', destination: 'الطائف', status: 'جاهزة', progress: 0 }
    ],
    imports: [
        { fileName: 'orders_2024_12.csv', date: '2024-12-15', status: 'تم الاستيراد', records: 150 },
        { fileName: 'drivers_update.csv', date: '2024-12-14', status: 'تم الاستيراد', records: 25 },
        { fileName: 'fleet_maintenance.csv', date: '2024-12-13', status: 'فشل', records: 0 },
        { fileName: 'trips_data.csv', date: '2024-12-12', status: 'قيد المعالجة', records: 0 }
    ],
    cargoItems: [
        { id: 'C001', name: 'صندوق ١', width: 2.0, height: 1.5, depth: 1.0, weight: 500, priority: 'عالية' },
        { id: 'C002', name: 'صندوق ٢', width: 1.5, height: 1.2, depth: 0.8, weight: 300, priority: 'عادية' },
        { id: 'C003', name: 'صندوق ٣', width: 2.5, height: 1.8, depth: 1.2, weight: 800, priority: 'عاجلة' },
        { id: 'C004', name: 'صندوق ٤', width: 1.8, height: 1.5, depth: 1.0, weight: 450, priority: 'عادية' },
        { id: 'C005', name: 'صندوق ٥', width: 2.2, height: 1.6, depth: 1.1, weight: 600, priority: 'عالية' }
    ]
};

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupLogin();
    setupNavigation();
    setupDarkMode();
    setupGlobalSearch();
    setupForms();
    setupChat();
    setupNotifications();
    setupFilters();
    setupTabs();
    setupFileUpload();
    populateTables();
    setupCharts();
    setupLoadPlanner3D();
}

// ============================================
// Login Functionality
// ============================================

function setupLogin() {
    const loginForm = document.getElementById('loginForm');
    const loginScreen = document.getElementById('loginScreen');
    const dashboard = document.getElementById('dashboard');
    const loginError = document.getElementById('loginError');

    // Check if already logged in (stored in sessionStorage)
    if (sessionStorage.getItem('loggedIn') === 'true') {
        loginScreen.style.display = 'none';
        dashboard.style.display = 'block';
        return;
    }

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Basic validation
        if (!email || !password) {
            loginError.textContent = 'يرجى إدخال البريد الإلكتروني وكلمة المرور';
            loginError.classList.add('show');
            return;
        }

        // Simple validation (in real app, this would be an API call)
        if (email.includes('@') && password.length >= 6) {
            sessionStorage.setItem('loggedIn', 'true');
            loginScreen.style.display = 'none';
            dashboard.style.display = 'block';
        } else {
            loginError.textContent = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
            loginError.classList.add('show');
        }
    });
}

// ============================================
// Navigation
// ============================================

function setupNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');

    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Remove active class from all menu items and sections
            menuItems.forEach(mi => mi.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked item and corresponding section
            this.classList.add('active');
            const section = document.getElementById(targetSection);
            if (section) {
                section.classList.add('active');
            }

            // Update navbar buttons
            if (targetSection === 'notifications') {
                document.getElementById('notificationsBtn').click();
            }
            if (targetSection === 'profile') {
                document.getElementById('profileBtn').click();
            }
        });
    });

    // Navbar buttons
    document.getElementById('notificationsBtn').addEventListener('click', function() {
        showSection('notifications');
    });

    document.getElementById('profileBtn').addEventListener('click', function() {
        showSection('profile');
    });
}

function showSection(sectionId) {
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');
    
    menuItems.forEach(mi => {
        if (mi.getAttribute('data-section') === sectionId) {
            mi.classList.add('active');
        } else {
            mi.classList.remove('active');
        }
    });
    
    sections.forEach(s => {
        if (s.id === sectionId) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });
}

// ============================================
// Dark Mode
// ============================================

function setupDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';

    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        darkModeToggle.innerHTML = '<span>☀️</span>';
    }

    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        this.innerHTML = isDark ? '<span>☀️</span>' : '<span>🌙</span>';
    });
}

// ============================================
// Global Search
// ============================================

function setupGlobalSearch() {
    const searchInput = document.getElementById('globalSearch');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const activeSection = document.querySelector('.content-section.active');
        
        if (!activeSection) return;

        // Search in tables
        const tables = activeSection.querySelectorAll('table tbody tr');
        tables.forEach(row => {
            const text = row.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// ============================================
// Forms
// ============================================

function setupForms() {
    // Add Truck Form
    const addTruckBtn = document.getElementById('addTruckBtn');
    const addTruckForm = document.getElementById('addTruckForm');
    const truckForm = document.getElementById('truckForm');
    const cancelTruckBtn = document.getElementById('cancelTruckBtn');

    addTruckBtn.addEventListener('click', function() {
        addTruckForm.style.display = 'block';
    });

    cancelTruckBtn.addEventListener('click', function() {
        addTruckForm.style.display = 'none';
        truckForm.reset();
    });

    truckForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const truckData = {
            id: 'F' + String(dummyData.fleet.length + 1).padStart(3, '0'),
            type: document.getElementById('truckType').value,
            capacity: document.getElementById('truckCapacity').value,
            status: document.getElementById('truckStatus').value,
            lastMaintenance: new Date().toISOString().split('T')[0]
        };
        dummyData.fleet.push(truckData);
        populateFleetTable();
        addTruckForm.style.display = 'none';
        truckForm.reset();
        alert('تم إضافة الشاحنة بنجاح');
    });

    // Create Order Form
    const createOrderBtn = document.getElementById('createOrderBtn');
    const createOrderForm = document.getElementById('createOrderForm');
    const orderForm = document.getElementById('orderForm');
    const cancelOrderBtn = document.getElementById('cancelOrderBtn');

    createOrderBtn.addEventListener('click', function() {
        createOrderForm.style.display = 'block';
    });

    cancelOrderBtn.addEventListener('click', function() {
        createOrderForm.style.display = 'none';
        orderForm.reset();
    });

    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const orderData = {
            id: 'ORD' + String(dummyData.orders.length + 1).padStart(3, '0'),
            customer: 'عميل جديد',
            pickup: document.getElementById('pickupLocation').value,
            dropoff: document.getElementById('dropoffLocation').value,
            date: document.getElementById('orderDate').value,
            status: 'قيد التخطيط'
        };
        dummyData.orders.push(orderData);
        populateOrdersTable();
        createOrderForm.style.display = 'none';
        orderForm.reset();
        alert('تم إنشاء الطلب بنجاح');
    });

    // Smart Engine Form
    const smartEngineForm = document.getElementById('smartEngineForm');
    const smartEngineResult = document.getElementById('smartEngineResult');

    smartEngineForm.addEventListener('submit', function(e) {
        e.preventDefault();
        generateSmartEngineResult();
        smartEngineResult.style.display = 'block';
        smartEngineResult.scrollIntoView({ behavior: 'smooth' });
    });
}

// ============================================
// Chat Functionality
// ============================================

function setupChat() {
    const conversationsList = document.getElementById('conversationsList');
    const chatMessages = document.getElementById('chatMessages');
    const chatTitle = document.getElementById('chatTitle');
    const sendMessageBtn = document.getElementById('sendMessageBtn');
    const chatInput = document.getElementById('chatInput');
    let currentConversation = null;

    // Populate conversations list
    dummyData.conversations.forEach(conv => {
        const item = document.createElement('div');
        item.className = 'conversation-item';
        item.textContent = conv.name;
        item.setAttribute('data-conv-id', conv.id);
        
        item.addEventListener('click', function() {
            document.querySelectorAll('.conversation-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            currentConversation = conv.id;
            chatTitle.textContent = conv.name;
            displayChatMessages(conv.id);
        });
        
        conversationsList.appendChild(item);
    });

    // Send message
    function sendMessage() {
        if (!currentConversation || !chatInput.value.trim()) return;

        const message = {
            text: chatInput.value,
            time: new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }),
            outgoing: true
        };

        if (!dummyData.chatMessages[currentConversation]) {
            dummyData.chatMessages[currentConversation] = [];
        }
        dummyData.chatMessages[currentConversation].push(message);
        displayChatMessages(currentConversation);
        chatInput.value = '';
    }

    sendMessageBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    function displayChatMessages(convId) {
        chatMessages.innerHTML = '';
        const messages = dummyData.chatMessages[convId] || [];
        
        if (messages.length === 0) {
            chatMessages.innerHTML = '<p class="placeholder-text">لا توجد رسائل بعد</p>';
            return;
        }

        messages.forEach(msg => {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${msg.outgoing ? 'outgoing' : ''}`;
            messageDiv.innerHTML = `
                <div class="message-bubble">${msg.text}</div>
                <span class="message-time">${msg.time}</span>
            `;
            chatMessages.appendChild(messageDiv);
        });
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// ============================================
// Notifications
// ============================================

function setupNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    
    function displayNotifications() {
        notificationsList.innerHTML = '';
        dummyData.notifications.forEach(notif => {
            const item = document.createElement('div');
            item.className = `notification-item ${notif.severity} ${notif.read ? 'read' : ''}`;
            item.innerHTML = `
                <div class="notification-header">
                    <span class="notification-title">${notif.title}</span>
                    <span class="notification-time">${notif.time}</span>
                </div>
                <span class="notification-type">${notif.type}</span>
            `;
            
            item.addEventListener('click', function() {
                notif.read = true;
                item.classList.add('read');
            });
            
            notificationsList.appendChild(item);
        });
    }
    
    displayNotifications();
}

// ============================================
// Filters
// ============================================

function setupFilters() {
    // Period filters
    const periodFilters = document.querySelectorAll('.filter-btn[data-period]');
    periodFilters.forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn[data-period]').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            // In a real app, this would filter data
        });
    });

    // Order status filter
    const orderStatusFilter = document.getElementById('orderStatusFilter');
    if (orderStatusFilter) {
        orderStatusFilter.addEventListener('change', function() {
            filterOrdersTable(this.value);
        });
    }
}

function filterOrdersTable(status) {
    const rows = document.querySelectorAll('#ordersTable tr');
    rows.forEach(row => {
        if (status === 'all') {
            row.style.display = '';
        } else {
            const rowStatus = row.querySelector('td:nth-child(6)')?.textContent.trim();
            row.style.display = rowStatus === status ? '' : 'none';
        }
    });
}

// ============================================
// Tabs
// ============================================

function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            const tabContent = document.getElementById(targetTab + 'Tab');
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
}

// ============================================
// File Upload
// ============================================

function setupFileUpload() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('csvFileInput');

    dropZone.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', function() {
        this.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', function(e) {
        e.preventDefault();
        this.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });

    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            handleFileUpload(this.files[0]);
        }
    });
}

function handleFileUpload(file) {
    // In a real app, this would parse and upload the file
    alert(`تم اختيار الملف: ${file.name}\n(هذه وظيفة تجريبية فقط)`);
    
    // Add to imports table
    const importData = {
        fileName: file.name,
        date: new Date().toISOString().split('T')[0],
        status: 'قيد المعالجة',
        records: 0
    };
    dummyData.imports.unshift(importData);
    populateImportsTable();
}

// ============================================
// Populate Tables
// ============================================

function populateTables() {
    populateUpcomingTripsTable();
    populateFleetTable();
    populateDriversTable();
    populateOrdersTable();
    populateActivityTable();
    populateMapTripsList();
    populateImportsTable();
    populateSmartEngineForm();
}

function populateUpcomingTripsTable() {
    const tbody = document.getElementById('upcomingTripsTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    dummyData.upcomingTrips.forEach(trip => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${trip.id}</td>
            <td>${trip.driver}</td>
            <td>${trip.destination}</td>
            <td><span class="status-badge status-in-progress">${trip.status}</span></td>
            <td>${trip.time}</td>
        `;
        tbody.appendChild(row);
    });
}

function populateFleetTable() {
    const tbody = document.getElementById('fleetTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    dummyData.fleet.forEach(truck => {
        const statusClass = truck.status === 'متاحة' ? 'status-available' : 
                           truck.status === 'في رحلة' ? 'status-in-trip' : 'status-maintenance';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${truck.id}</td>
            <td>${truck.type}</td>
            <td>${truck.capacity} طن</td>
            <td><span class="status-badge ${statusClass}">${truck.status}</span></td>
            <td>${truck.lastMaintenance}</td>
            <td><button class="btn btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;">تعديل</button></td>
        `;
        tbody.appendChild(row);
    });
}

function populateDriversTable() {
    const tbody = document.getElementById('driversTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    dummyData.drivers.forEach(driver => {
        const stars = '⭐'.repeat(Math.floor(driver.rating));
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${driver.name}</td>
            <td>${driver.idNumber}</td>
            <td>${driver.phone}</td>
            <td>${driver.trips}</td>
            <td><span class="rating-stars">${stars}</span> ${driver.rating}</td>
            <td><button class="btn btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;" onclick="showDriverDetail('${driver.id}')">عرض التفاصيل</button></td>
        `;
        tbody.appendChild(row);
    });
}

function showDriverDetail(driverId) {
    const driver = dummyData.drivers.find(d => d.id === driverId);
    if (!driver) return;
    
    const panel = document.getElementById('driverDetailContent');
    panel.innerHTML = `
        <h4>${driver.name}</h4>
        <p><strong>رقم الهوية:</strong> ${driver.idNumber}</p>
        <p><strong>رقم الجوال:</strong> ${driver.phone}</p>
        <p><strong>عدد الرحلات:</strong> ${driver.trips}</p>
        <p><strong>تقييم الأداء:</strong> <span class="rating-stars">${'⭐'.repeat(Math.floor(driver.rating))}</span> ${driver.rating}/5</p>
        <hr style="margin: 1rem 0; border-color: var(--border-color);">
        <h5>آخر الرحلات</h5>
        <ul style="list-style: none; padding: 0;">
            <li>TR001 - الرياض - ${new Date().toLocaleDateString('ar-SA')}</li>
            <li>TR002 - جدة - ${new Date(Date.now() - 86400000).toLocaleDateString('ar-SA')}</li>
            <li>TR003 - الدمام - ${new Date(Date.now() - 172800000).toLocaleDateString('ar-SA')}</li>
        </ul>
    `;
}

function populateOrdersTable() {
    const tbody = document.getElementById('ordersTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    dummyData.orders.forEach(order => {
        const statusClass = order.status === 'تم التسليم' ? 'status-delivered' :
                           order.status === 'متأخر' ? 'status-delayed' :
                           order.status === 'في الطريق' ? 'status-in-progress' : 'status-pending';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.pickup}</td>
            <td>${order.dropoff}</td>
            <td>${order.date}</td>
            <td><span class="status-badge ${statusClass}">${order.status}</span></td>
            <td><button class="btn btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;">عرض</button></td>
        `;
        tbody.appendChild(row);
    });
}

function populateActivityTable() {
    const tbody = document.getElementById('activityTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    dummyData.activityLog.forEach(activity => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${activity.user}</td>
            <td>${activity.action}</td>
            <td>${activity.time}</td>
            <td>${activity.details}</td>
        `;
        tbody.appendChild(row);
    });
}

function populateMapTripsList() {
    const list = document.getElementById('mapTripsList');
    if (!list) return;
    
    list.innerHTML = '';
    dummyData.mapTrips.forEach(trip => {
        const item = document.createElement('div');
        item.className = 'trip-item';
        item.innerHTML = `
            <h4>${trip.id}</h4>
            <p><strong>السائق:</strong> ${trip.driver}</p>
            <p><strong>الوجهة:</strong> ${trip.destination}</p>
            <p><strong>الحالة:</strong> ${trip.status}</p>
            <div class="progress-bar" style="margin-top: 0.5rem;">
                <div class="progress-fill" style="width: ${trip.progress}%"></div>
            </div>
        `;
        list.appendChild(item);
    });
}

function populateImportsTable() {
    const tbody = document.getElementById('importsTable');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    dummyData.imports.forEach(imp => {
        const statusClass = imp.status === 'تم الاستيراد' ? 'status-delivered' :
                           imp.status === 'فشل' ? 'status-delayed' : 'status-pending';
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${imp.fileName}</td>
            <td>${imp.date}</td>
            <td><span class="status-badge ${statusClass}">${imp.status}</span></td>
            <td>${imp.records}</td>
        `;
        tbody.appendChild(row);
    });
}

function populateSmartEngineForm() {
    const trucksMultiSelect = document.getElementById('trucksMultiSelect');
    const specificOrders = document.getElementById('specificOrders');
    
    if (trucksMultiSelect) {
        trucksMultiSelect.innerHTML = '';
        dummyData.fleet.filter(t => t.status === 'متاحة').forEach(truck => {
            const item = document.createElement('div');
            item.className = 'multi-select-item';
            item.innerHTML = `
                <input type="checkbox" value="${truck.id}" id="truck_${truck.id}">
                <label for="truck_${truck.id}">${truck.id} - ${truck.type} (${truck.capacity} طن)</label>
            `;
            trucksMultiSelect.appendChild(item);
        });
    }
    
    if (specificOrders) {
        specificOrders.innerHTML = '';
        dummyData.orders.filter(o => o.status === 'قيد التخطيط').forEach(order => {
            const option = document.createElement('option');
            option.value = order.id;
            option.textContent = `${order.id} - ${order.pickup} → ${order.dropoff}`;
            specificOrders.appendChild(option);
        });
    }
}

// ============================================
// Charts
// ============================================

function setupCharts() {
    setupOrdersChart();
    setupTripsByStatusChart();
    setupOrdersByRegionChart();
}

function setupOrdersChart() {
    const chartContainer = document.getElementById('ordersChart');
    if (!chartContainer) return;
    
    // Generate data for last 7 days
    const days = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
    const values = [12, 15, 18, 14, 20, 16, 19];
    const maxValue = Math.max(...values);
    
    chartContainer.innerHTML = '';
    days.forEach((day, index) => {
        const bar = document.createElement('div');
        bar.className = 'bar';
        const height = (values[index] / maxValue) * 100;
        bar.style.height = height + '%';
        bar.innerHTML = `<span class="bar-label">${day}</span>`;
        bar.title = `${day}: ${values[index]} طلب`;
        chartContainer.appendChild(bar);
    });
}

function setupTripsByStatusChart() {
    const chartContainer = document.getElementById('tripsByStatusChart');
    if (!chartContainer) return;
    
    const data = [
        { label: 'تم التسليم', value: 65 },
        { label: 'في الطريق', value: 25 },
        { label: 'قيد التخطيط', value: 8 },
        { label: 'متأخر', value: 2 }
    ];
    
    chartContainer.innerHTML = '';
    data.forEach(item => {
        const chartItem = document.createElement('div');
        chartItem.className = 'chart-item';
        chartItem.innerHTML = `
            <span class="chart-item-label">${item.label}</span>
            <div class="chart-item-bar">
                <div class="chart-item-fill" style="width: ${item.value}%">${item.value}%</div>
            </div>
        `;
        chartContainer.appendChild(chartItem);
    });
}

function setupOrdersByRegionChart() {
    const chartContainer = document.getElementById('ordersByRegionChart');
    if (!chartContainer) return;
    
    const data = [
        { label: 'الرياض', value: 35 },
        { label: 'جدة', value: 28 },
        { label: 'الدمام', value: 20 },
        { label: 'الطائف', value: 12 },
        { label: 'أخرى', value: 5 }
    ];
    
    chartContainer.innerHTML = '';
    data.forEach(item => {
        const chartItem = document.createElement('div');
        chartItem.className = 'chart-item';
        chartItem.innerHTML = `
            <span class="chart-item-label">${item.label}</span>
            <div class="chart-item-bar">
                <div class="chart-item-fill" style="width: ${item.value}%">${item.value}%</div>
            </div>
        `;
        chartContainer.appendChild(chartItem);
    });
}

// ============================================
// Smart Engine Result
// ============================================

function generateSmartEngineResult() {
    const selectedTrucks = Array.from(document.querySelectorAll('#trucksMultiSelect input:checked'))
        .map(cb => cb.value);
    
    const suggestedTrips = document.getElementById('suggestedTrips');
    const truckAssignment = document.getElementById('truckAssignment');
    const optimizedRoutes = document.getElementById('optimizedRoutes');
    
    // Generate suggested trips
    suggestedTrips.innerHTML = '<ul class="result-list">';
    for (let i = 1; i <= 3; i++) {
        suggestedTrips.innerHTML += `
            <li>
                <strong>رحلة ${i}:</strong> الرياض → جدة → الدمام
                <br>المسافة: ${200 + i * 50} كم | الوقت المتوقع: ${3 + i} ساعات
            </li>
        `;
    }
    suggestedTrips.innerHTML += '</ul>';
    
    // Generate truck assignment
    truckAssignment.innerHTML = '<ul class="result-list">';
    selectedTrucks.forEach((truckId, index) => {
        const truck = dummyData.fleet.find(t => t.id === truckId);
        if (truck) {
            truckAssignment.innerHTML += `
                <li>
                    <strong>${truck.id}:</strong> ${truck.type} (${truck.capacity} طن)
                    <br>عدد الطلبات: ${2 + index} | المسار الأمثل: ${index + 1}
                </li>
            `;
        }
    });
    truckAssignment.innerHTML += '</ul>';
    
    // Generate optimized routes
    optimizedRoutes.innerHTML = '<ul class="result-list">';
    for (let i = 1; i <= selectedTrucks.length; i++) {
        optimizedRoutes.innerHTML += `
            <li>
                <strong>مسار ${i}:</strong>
                <br>النقطة أ → النقطة ب → النقطة ج
                <br>المسافة الإجمالية: ${150 + i * 30} كم
                <br>توفير الوقت: ${i * 15} دقيقة
            </li>
        `;
    }
    optimizedRoutes.innerHTML += '</ul>';
}

// ============================================
// 3D Load Planner
// ============================================

function setupLoadPlanner3D() {
    setupCargoForm();
    setupViewControls();
    renderCargoTable();
    renderTruckView();
    updateLoadSummary();
    updateConstraints();
}

// Cargo Items Management
function setupCargoForm() {
    const addCargoForm = document.getElementById('addCargoForm');
    if (!addCargoForm) return;

    addCargoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const cargoData = {
            id: 'C' + String(dummyData.cargoItems.length + 1).padStart(3, '0'),
            name: document.getElementById('cargoName').value,
            width: parseFloat(document.getElementById('cargoWidth').value),
            height: parseFloat(document.getElementById('cargoHeight').value),
            depth: parseFloat(document.getElementById('cargoDepth').value),
            weight: parseFloat(document.getElementById('cargoWeight').value),
            priority: document.getElementById('cargoPriority').value
        };

        dummyData.cargoItems.push(cargoData);
        renderCargoTable();
        renderTruckView();
        updateLoadSummary();
        updateConstraints();
        addCargoForm.reset();
    });
}

function renderCargoTable() {
    const tbody = document.getElementById('cargoItemsTable');
    if (!tbody) return;

    tbody.innerHTML = '';
    dummyData.cargoItems.forEach(item => {
        const row = document.createElement('tr');
        const priorityClass = item.priority === 'عاجلة' ? 'status-delayed' :
                             item.priority === 'عالية' ? 'status-in-progress' : 'status-pending';
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.width} × ${item.height} × ${item.depth}</td>
            <td>${item.weight}</td>
            <td><span class="status-badge ${priorityClass}">${item.priority}</span></td>
            <td><button class="btn btn-secondary" style="padding: 0.25rem 0.75rem; font-size: 0.85rem;" onclick="removeCargoItem('${item.id}')">حذف</button></td>
        `;
        tbody.appendChild(row);
    });
}

function removeCargoItem(itemId) {
    dummyData.cargoItems = dummyData.cargoItems.filter(item => item.id !== itemId);
    renderCargoTable();
    renderTruckView();
    updateLoadSummary();
    updateConstraints();
}

// Truck 3D View
function setupViewControls() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const truckBox = document.getElementById('truckBox');
    
    if (!truckBox) return;

    // Set initial view (top view)
    truckBox.className = 'truck-box view-top';

    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            viewButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.getAttribute('data-view');
            truckBox.className = 'truck-box view-' + view;
            renderTruckView();
        });
    });
}

function renderTruckView() {
    const truckBox = document.getElementById('truckBox');
    if (!truckBox) return;

    // Clear existing boxes
    truckBox.innerHTML = '';

    // Render up to 8 cargo boxes (or all if less than 8)
    const boxesToRender = dummyData.cargoItems.slice(0, 8);
    
    boxesToRender.forEach((item, index) => {
        const cargoBox = document.createElement('div');
        cargoBox.className = 'cargo-box';
        cargoBox.setAttribute('data-cargo-id', item.id);
        
        // Different colors based on priority
        if (item.priority === 'عاجلة') {
            cargoBox.style.backgroundColor = '#f44336';
            cargoBox.style.borderColor = '#d32f2f';
        } else if (item.priority === 'عالية') {
            cargoBox.style.backgroundColor = '#ff9800';
            cargoBox.style.borderColor = '#f57c00';
        } else {
            cargoBox.style.backgroundColor = '#20b2aa';
            cargoBox.style.borderColor = '#1a9b94';
        }
        
        cargoBox.innerHTML = `
            <div class="cargo-box-label">
                <div>${item.name}</div>
                <div style="font-size: 0.7rem; margin-top: 0.25rem;">${item.weight}كجم</div>
            </div>
        `;
        
        truckBox.appendChild(cargoBox);
    });
}

// Load Summary
function updateLoadSummary() {
    const totalCount = dummyData.cargoItems.length;
    const totalWeight = dummyData.cargoItems.reduce((sum, item) => sum + item.weight, 0);
    const maxWeight = 20000; // 20 tons
    const fillPercentage = (totalWeight / maxWeight) * 100;

    const countEl = document.getElementById('totalCargoCount');
    const weightEl = document.getElementById('totalWeight');
    const fillBar = document.getElementById('fillPercentageBar');
    const fillText = document.getElementById('fillPercentageText');

    if (countEl) countEl.textContent = totalCount;
    if (weightEl) weightEl.innerHTML = `${totalWeight.toLocaleString()} <span>كجم</span>`;
    if (fillBar) {
        fillBar.style.width = Math.min(fillPercentage, 100) + '%';
        fillBar.textContent = fillPercentage >= 100 ? '100%' : Math.round(fillPercentage) + '%';
    }
    if (fillText) fillText.textContent = Math.round(fillPercentage) + '%';
}

// Constraints & Warnings
function updateConstraints() {
    const constraintsList = document.getElementById('constraintsList');
    if (!constraintsList) return;

    const totalWeight = dummyData.cargoItems.reduce((sum, item) => sum + item.weight, 0);
    const maxWeight = 20000;
    const weightPercentage = (totalWeight / maxWeight) * 100;
    const itemCount = dummyData.cargoItems.length;

    constraintsList.innerHTML = '';

    // Success message
    if (weightPercentage < 80 && itemCount < 15) {
        const successItem = document.createElement('div');
        successItem.className = 'constraint-item success';
        successItem.textContent = '✓ تحميل مقبول';
        constraintsList.appendChild(successItem);
    }

    // Weight warnings
    if (weightPercentage >= 80 && weightPercentage < 95) {
        const warningItem = document.createElement('div');
        warningItem.className = 'constraint-item warning';
        warningItem.textContent = '⚠ اقتربت من الحد الأقصى للوزن';
        constraintsList.appendChild(warningItem);
    }

    if (weightPercentage >= 95) {
        const errorItem = document.createElement('div');
        errorItem.className = 'constraint-item error';
        errorItem.textContent = '✗ تجاوز الحد الأقصى للوزن! لا يمكن إضافة المزيد';
        constraintsList.appendChild(errorItem);
    }

    // Item count warnings
    if (itemCount >= 12 && itemCount < 15) {
        const warningItem = document.createElement('div');
        warningItem.className = 'constraint-item warning';
        warningItem.textContent = '⚠ اقتربت من الحد الأقصى لعدد الشحنات';
        constraintsList.appendChild(warningItem);
    }

    if (itemCount >= 15) {
        const errorItem = document.createElement('div');
        errorItem.className = 'constraint-item error';
        errorItem.textContent = '✗ لا يمكن إضافة شحنة جديدة - تم الوصول للحد الأقصى';
        constraintsList.appendChild(errorItem);
    }

    // Space warnings (simulated)
    if (itemCount >= 8) {
        const warningItem = document.createElement('div');
        warningItem.className = 'constraint-item warning';
        warningItem.textContent = '⚠ المساحة الخلفية محدودة - قد تحتاج لترتيب أفضل';
        constraintsList.appendChild(warningItem);
    }
}

