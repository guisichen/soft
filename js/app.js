// 确保config.js已加载
if (!window.config) {
    console.error('配置文件未加载，请确保在app.js之前加载config.js');
}

// 从配置中获取Supabase连接信息
const { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY } = window.config?.supabase || {};

// 检查必要的配置信息是否存在
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.warn('Supabase配置信息未设置，请在config.js中更新您的Supabase项目URL和匿名密钥');
}

// 初始化Supabase客户端
const supabase = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// 错误处理函数
function handleError(error) {
    console.error('发生错误:', error);
    return { success: false, error: error.message };
}

// 显示加载状态
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<p>加载中...</p>';
    }
}

// 显示错误消息
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `<p class="error-message">错误: ${message}</p>`;
    }
}

// 显示成功消息
function showSuccess(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `<p class="success-message">${message}</p>`;
    }
}

// 获取当前日期
function getCurrentDate() {
    const now = new Date();
    return now.toISOString().split('T')[0];
}

// 格式化日期显示
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// 导出函数，供其他JavaScript文件使用
window.app = {
    supabase,
    handleError,
    showLoading,
    showError,
    showSuccess,
    getCurrentDate,
    formatDate
};