document.addEventListener('DOMContentLoaded', async () => {
    const postList = document.getElementById('blog-posts');
    const { supabase, handleError, showLoading, showError, formatDate } = window.app;

    // 模拟博客文章数据，用于离线测试
    const mockPosts = [
        {
            id: '1',
            title: '欢迎来到我的个人博客',
            content: '这是我的第一篇博客文章。在这个博客中，我将分享我的学习心得、技术见解和生活感悟。我热爱编程和技术，希望通过这个平台与大家交流分享。',
            excerpt: '欢迎来到我的个人博客，这里将分享我的学习心得和技术见解。',
            author: '博主',
            created_at: '2025-01-15T00:00:00Z',
            is_published: true
        },
        {
            id: '2',
            title: '学习Web开发的一些心得',
            content: '在学习Web开发的过程中，我积累了一些经验和心得。首先，基础知识非常重要，HTML、CSS和JavaScript是构建现代网站的基础。其次，实践是最好的学习方式，通过实际项目可以巩固所学知识。最后，要保持学习的热情，Web技术发展迅速，需要不断更新自己的知识。',
            excerpt: '分享学习Web开发过程中的经验和心得。',
            author: '博主',
            created_at: '2025-01-10T00:00:00Z',
            is_published: true
        },
        {
            id: '3',
            title: 'Supabase和Netlify的使用体验',
            content: '最近在项目中使用了Supabase作为后端服务和Netlify进行部署，这两个工具都非常优秀。Supabase提供了强大的数据库和认证功能，而Netlify则让部署变得简单快捷。本文将分享我的使用体验和一些实用技巧。',
            excerpt: '分享Supabase和Netlify的使用体验和实用技巧。',
            author: '博主',
            created_at: '2025-01-05T00:00:00Z',
            is_published: true
        }
    ];

    try {
        showLoading('blog-posts');

        // 检查Supabase是否已配置并可用
        if (!supabase) {
            console.warn('Supabase未配置，使用模拟数据');
            // 使用模拟数据
            renderPosts(mockPosts);
            return;
        }

        // 从Supabase获取博客文章
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.warn('从Supabase获取数据失败，使用模拟数据:', error);
            // 使用模拟数据作为回退
            renderPosts(mockPosts);
            return;
        }

        // 如果有文章数据，渲染文章列表
        if (data && data.length > 0) {
            renderPosts(data);
        } else {
            // 没有文章时，也使用模拟数据
            renderPosts(mockPosts);
        }
    } catch (error) {
        console.error('加载博客文章失败:', error);
        // 发生任何错误时，使用模拟数据
        renderPosts(mockPosts);
    }

    // 渲染文章列表的函数
    function renderPosts(posts) {
        postList.innerHTML = '';
        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';
            postCard.innerHTML = `
                <div class="post-content">
                    <h4>${post.title}</h4>
                    <div class="post-date">${formatDate(post.created_at)}</div>
                    <p>${post.excerpt || post.content.substring(0, 100)}...</p>
                    <a href="#" class="read-more">阅读更多</a>
                </div>
            `;
            postList.appendChild(postCard);
        });
    }
});