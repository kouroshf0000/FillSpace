// Authentication and User Management

// Initialize demo accounts if they don't exist
function initializeDemoAccounts() {
    const users = JSON.parse(localStorage.getItem('fillspace_users') || '[]');
    
    const demoTenant = {
        id: 'user_demo_tenant',
        accountType: 'tenant',
        firstName: 'Demo',
        lastName: 'Tenant',
        email: 'tenant@fillspace.com',
        phone: '+1 (555) 123-4567',
        password: 'demo1234',
        createdAt: '2026-01-01T00:00:00.000Z',
        verified: true,
        profile: {
            occupation: 'Entrepreneur',
            annualIncome: 75000,
            creditScore: 720,
            backgroundCheck: 'approved',
            businessName: 'Demo Retail Co.',
            paymentMethods: ['Visa ending in 4242']
        }
    };
    
    const demoOwner = {
        id: 'user_demo_owner',
        accountType: 'owner',
        firstName: 'Demo',
        lastName: 'Owner',
        email: 'owner@fillspace.com',
        phone: '+1 (555) 987-6543',
        password: 'demo1234',
        createdAt: '2026-01-01T00:00:00.000Z',
        verified: true,
        profile: {
            company: 'Demo Properties LLC',
            properties: ['FS-001-BB-2026', 'FS-003-SEA-2026'],
            totalListings: 2,
            totalEarnings: 45000
        }
    };
    
    // Add demo accounts if they don't exist
    if (!users.find(u => u.email === 'tenant@fillspace.com')) {
        users.push(demoTenant);
    }
    if (!users.find(u => u.email === 'owner@fillspace.com')) {
        users.push(demoOwner);
    }
    
    localStorage.setItem('fillspace_users', JSON.stringify(users));
}

// Initialize on load
initializeDemoAccounts();

// Simulated user database (in production, this would be a real backend)
const users = JSON.parse(localStorage.getItem('fillspace_users') || '[]');
let currentUser = JSON.parse(localStorage.getItem('fillspace_current_user') || 'null');

// Account type management
let selectedAccountType = 'tenant';

function switchAccountType(type, buttonEl) {
    selectedAccountType = type;
    const buttons = document.querySelectorAll('.toggle-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    const activeButton = buttonEl || (typeof event !== 'undefined' ? event.target : null);
    if (activeButton) {
        activeButton.classList.add('active');
    }
}

function selectAccountType(type) {
    selectedAccountType = type;
    document.getElementById('accountType').value = type;
    
    // Hide selection, show form
    document.getElementById('accountTypeSelection').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('divider').style.display = 'none';
    document.getElementById('socialSignup').style.display = 'none';
}

function backToTypeSelection() {
    document.getElementById('accountTypeSelection').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('divider').style.display = 'block';
    document.getElementById('socialSignup').style.display = 'flex';
}

// Login handler
function handleLogin(event) {
    event.preventDefault();
    
    // Reload users from storage to get latest data
    const users = JSON.parse(localStorage.getItem('fillspace_users') || '[]');
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Find user
    const user = users.find(u => u.email === email);
    
    if (!user) {
        alert('No account found with this email. Please sign up first.');
        return;
    }
    
    if (user.password !== password) {
        alert('Incorrect password. Please try again.');
        return;
    }
    
    // Store user session
    currentUser = user;
    localStorage.setItem('fillspace_current_user', JSON.stringify(user));
    
    if (rememberMe) {
        localStorage.setItem('fillspace_remember', 'true');
    }
    
    // Redirect based on account type
    if (user.accountType === 'owner') {
        window.location.href = 'dashboard-owner.html';
    } else {
        window.location.href = 'dashboard-tenant.html';
    }
}

// Signup handler
function handleSignup(event) {
    event.preventDefault();
    
    // Reload users from storage
    const users = JSON.parse(localStorage.getItem('fillspace_users') || '[]');
    
    const userData = {
        id: 'user_' + Date.now(),
        accountType: document.getElementById('accountType').value,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('signupEmail').value,
        phone: document.getElementById('phone').value,
        password: document.getElementById('signupPassword').value,
        createdAt: new Date().toISOString(),
        verified: false,
        profile: {}
    };
    
    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
        alert('An account with this email already exists. Please log in.');
        return;
    }
    
    // Validate password
    if (userData.password.length < 8) {
        alert('Password must be at least 8 characters long.');
        return;
    }
    
    // Add user to database
    users.push(userData);
    localStorage.setItem('fillspace_users', JSON.stringify(users));
    
    // Auto login
    currentUser = userData;
    localStorage.setItem('fillspace_current_user', JSON.stringify(userData));
    
    // Redirect to onboarding based on account type
    if (userData.accountType === 'owner') {
        window.location.href = 'onboarding-owner.html';
    } else {
        window.location.href = 'onboarding-tenant.html';
    }
}

// Social login (simulated)
function socialLogin(provider) {
    alert(`Social login with ${provider} would be integrated here.\n\nIn production, this would use OAuth 2.0 with:\n- Google Sign-In\n- Apple Sign-In\n- Or other providers`);
}

// Check if user is logged in
function checkAuth() {
    if (!currentUser) {
        // Not logged in, redirect to login
        if (!window.location.pathname.includes('login') && 
            !window.location.pathname.includes('signup') &&
            !window.location.pathname.includes('index') &&
            !window.location.pathname.includes('browse') &&
            !window.location.pathname.includes('about') &&
            !window.location.pathname.includes('how-it-works') &&
            !window.location.pathname.includes('list-property') &&
            !window.location.pathname.includes('property-detail')) {
            window.location.href = 'login.html';
        }
    }
    return currentUser;
}

// Logout
function logout() {
    localStorage.removeItem('fillspace_current_user');
    localStorage.removeItem('fillspace_remember');
    currentUser = null;
    window.location.href = 'index.html';
}

// Update navigation for logged in users
document.addEventListener('DOMContentLoaded', function() {
    if (currentUser && document.querySelector('.nav-cta')) {
        const navCta = document.querySelector('.nav-cta');
        navCta.innerHTML = `
            <a href="${currentUser.accountType === 'owner' ? 'dashboard-owner.html' : 'dashboard-tenant.html'}" class="btn-outline">
                Dashboard
            </a>
            <button onclick="logout()" class="btn-primary">Log out</button>
        `;
    }
});

// Export for use in other scripts
window.FillSpaceAuth = {
    currentUser,
    checkAuth,
    logout,
    isOwner: () => currentUser && currentUser.accountType === 'owner',
    isTenant: () => currentUser && currentUser.accountType === 'tenant'
};
