document.addEventListener('DOMContentLoaded', async () => {
    const educationList = document.getElementById('education-data');
    const { supabase, handleError, showLoading, showError, formatDate } = window.app;

    // 模拟教育背景数据，用于离线测试
    const mockEducationData = [
        {
            id: '1',
            institution: '北京大学',
            degree: '学士学位',
            field_of_study: '计算机科学与技术',
            start_date: '2018-09-01',
            end_date: '2022-06-30',
            description: '主修课程：数据结构、算法分析、计算机网络、数据库原理、操作系统等。在校期间积极参与编程竞赛和开源项目。',
            achievements: ['优秀毕业生', '一等奖学金']
        },
        {
            id: '2',
            institution: '清华大学',
            degree: '硕士学位',
            field_of_study: '软件工程',
            start_date: '2022-09-01',
            end_date: '2025-06-30',
            description: '主要研究方向：Web应用开发、云计算技术。参与多个企业级项目开发，积累了丰富的实践经验。',
            achievements: ['优秀研究生', '发表论文2篇']
        }
    ];

    try {
        showLoading('education-data');

        // 检查Supabase是否已配置并可用
        if (!supabase) {
            console.warn('Supabase未配置，使用模拟数据');
            // 使用模拟数据
            renderEducation(mockEducationData);
            return;
        }

        // 从Supabase获取教育背景数据
        const { data, error } = await supabase
            .from('education')
            .select('*')
            .order('end_date', { ascending: false });

        if (error) {
            console.warn('从Supabase获取数据失败，使用模拟数据:', error);
            // 使用模拟数据作为回退
            renderEducation(mockEducationData);
            return;
        }

        // 如果有教育背景数据，渲染列表
        if (data && data.length > 0) {
            renderEducation(data);
        } else {
            // 没有数据时，使用模拟数据
            renderEducation(mockEducationData);
        }
    } catch (error) {
        console.error('加载教育背景失败:', error);
        // 发生任何错误时，使用模拟数据
        renderEducation(mockEducationData);
    }

    // 渲染教育背景的函数
    function renderEducation(educationData) {
        educationList.innerHTML = '';
        educationData.forEach(item => {
            const eduItem = document.createElement('div');
            eduItem.className = 'education-item';
            
            // 格式化日期显示
            const startDate = item.start_date ? formatDate(item.start_date) : '';
            const endDate = item.end_date ? formatDate(item.end_date) : '至今';
            const dateRange = `${startDate} - ${endDate}`;
            
            // 构建成就列表
            let achievementsHtml = '';
            if (item.achievements && item.achievements.length > 0) {
                achievementsHtml = '<p><strong>成就：</strong>' + item.achievements.join(', ') + '</p>';
            }
            
            eduItem.innerHTML = `
                <h4>${item.institution}</h4>
                <p><strong>${item.degree}</strong> | ${item.field_of_study}</p>
                <p><small>${dateRange}</small></p>
                ${item.description ? `<p>${item.description}</p>` : ''}
                ${achievementsHtml}
            `;
            educationList.appendChild(eduItem);
        });
    }
});