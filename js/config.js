// 环境配置文件
// 请将以下配置信息替换为您在Supabase项目中获取的实际值

const config = {
    supabase: {
        url: 'https://your-project-url.supabase.co', // 替换为您的Supabase项目URL
        anonKey: 'your-anon-key' // 替换为您的Supabase匿名密钥
    },
    // 其他应用配置
    app: {
        title: '我的个人博客',
        description: '分享学习心得和技术见解的个人博客',
        debug: true // 在开发环境中设为true，生产环境中设为false
    }
};

// 导出配置
window.config = config;