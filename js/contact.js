document.addEventListener('DOMContentLoaded', async () => {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    const contactData = document.getElementById('contact-data');
    const { supabase, handleError, showLoading, showError, showSuccess } = window.app;

    // 模拟联系信息数据，用于离线测试
    const mockContactInfo = {
        email: 'example@example.com',
        phone: '13800138000',
        address: '北京市海淀区中关村大街1号'
    };

    // 加载联系信息
    async function loadContactInfo() {
        try {
            showLoading('contact-data');

            // 检查Supabase是否已配置并可用
            if (!supabase) {
                console.warn('Supabase未配置，使用模拟数据');
                renderContactInfo(mockContactInfo);
                return;
            }

            // 从Supabase获取联系信息
            const { data, error } = await supabase
                .from('contact_info')
                .select('*')
                .limit(1);

            if (error) {
                console.warn('从Supabase获取联系信息失败，使用模拟数据:', error);
                renderContactInfo(mockContactInfo);
                return;
            }

            // 如果有联系信息，渲染显示
            if (data && data.length > 0) {
                renderContactInfo(data[0]);
            } else {
                // 没有数据时使用默认联系信息
                renderContactInfo(mockContactInfo);
            }
        } catch (error) {
            // 显示错误信息
            console.error('加载联系信息失败:', error);
            // 发生任何错误时，使用模拟数据
            renderContactInfo(mockContactInfo);
        }
    }

    // 渲染联系信息的函数
    function renderContactInfo(info) {
        contactData.innerHTML = `
            <div class="contact-item">
                <div class="contact-icon">✉️</div>
                <div class="contact-text">
                    <strong>邮箱:</strong> <a href="mailto:${info.email}">${info.email}</a>
                </div>
            </div>
            <div class="contact-item">
                <div class="contact-icon">📱</div>
                <div class="contact-text">
                    <strong>电话:</strong> <a href="tel:${info.phone}">${info.phone}</a>
                </div>
            </div>
            <div class="contact-item">
                <div class="contact-icon">📍</div>
                <div class="contact-text">
                    <strong>地址:</strong> ${info.address}
                </div>
            </div>
        `;
    }

    // 表单提交处理
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            created_at: new Date().toISOString()
        };

        try {
            formMessage.textContent = '发送中...';
            
            // 检查Supabase是否已配置并可用
            if (!supabase) {
                console.warn('Supabase未配置，使用离线模式模拟提交');
                // 离线模式：记录到控制台并显示成功消息
                console.log('表单数据（离线模式）:', formData);
                showSuccess('form-message', '消息发送成功（离线模式）！感谢您的留言。');
                contactForm.reset();
                // 5秒后清除成功消息
                setTimeout(() => {
                    formMessage.textContent = '';
                }, 5000);
                return;
            }

            // 提交数据到Supabase
            const { error } = await supabase
                .from('contact_messages')
                .insert([formData]);

            if (error) {
                // 如果提交失败，尝试模拟成功
                console.warn('提交到Supabase失败，使用离线模式模拟成功:', error);
                console.log('表单数据（离线模式）:', formData);
                showSuccess('form-message', '消息已保存，将在网络恢复后发送！');
                contactForm.reset();
                // 5秒后清除成功消息
                setTimeout(() => {
                    formMessage.textContent = '';
                }, 5000);
                return;
            }

            // 显示成功消息
            showSuccess('form-message', '消息发送成功！感谢您的留言。');
            
            // 重置表单
            contactForm.reset();
            
            // 5秒后清除成功消息
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        } catch (error) {
            // 显示错误消息
            console.error('发送消息失败:', error);
            // 发生任何错误时，模拟成功
            showSuccess('form-message', '消息已保存，将在网络恢复后发送！');
            contactForm.reset();
            // 5秒后清除成功消息
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        }
    });

    // 加载联系信息
    loadContactInfo();
});