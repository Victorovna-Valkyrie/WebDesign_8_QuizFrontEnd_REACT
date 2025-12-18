// DOM Elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

// API base URL - 需要根据实际部署情况进行修改
const API_BASE_URL = 'http://localhost:8080';

// Event Listeners
if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
}

if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // 显示加载状态
    const loginBtn = document.getElementById('login-btn');
    const originalText = loginBtn.textContent;
    loginBtn.disabled = true;
    loginBtn.textContent = "登录中...";
    
    try {
        // 调用后端登录API
        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
                // 注意：登录请求不需要Authorization头
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.code === 1) {
            // 保存JWT token到localStorage
            localStorage.setItem('token', data.data.token || data.data);
            localStorage.setItem('username', username);
            
            // 跳转到答题页面
            window.location.href = 'index.html';
        } else {
            alert('登录失败: ' + (data.message || '未知错误'));
        }
    } catch (error) {
        console.error('登录错误:', error);
        alert('登录过程中发生错误: ' + error.message);
    } finally {
        // 恢复按钮状态
        loginBtn.disabled = false;
        loginBtn.textContent = originalText;
    }
}

// Handle registration
async function handleRegister(e) {
    e.preventDefault();
    
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // 确认密码一致
    if (password !== confirmPassword) {
        alert('两次输入的密码不一致');
        return;
    }
    
    // 显示加载状态
    const registerBtn = document.getElementById('register-btn');
    const originalText = registerBtn.textContent;
    registerBtn.disabled = true;
    registerBtn.textContent = "注册中...";
    
    try {
        // 调用后端注册API
        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
                // 注意：注册请求不需要Authorization头
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });
        
        const data = await response.json();
        
        if (response.ok && data.code === 1) {
            alert('注册成功！请登录');
            window.location.href = 'login.html';
        } else {
            alert('注册失败: ' + (data.message || '未知错误'));
        }
    } catch (error) {
        console.error('注册错误:', error);
        alert('注册过程中发生错误: ' + error.message);
    } finally {
        // 恢复按钮状态
        registerBtn.disabled = false;
        registerBtn.textContent = originalText;
    }
}

// JWT Token验证函数
async function verifyToken(token) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        return response.ok;
    } catch (error) {
        console.error('Token验证错误:', error);
        return false;
    }
}

// 检查用户是否已登录
async function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        return false;
    }
    
    // 验证token有效性
    const isValid = await verifyToken(token);
    if (!isValid) {
        // token无效，清除本地存储
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        return false;
    }
    
    return true;
}