# 个人博客网站项目

这是一个使用HTML、CSS、JavaScript和Supabase构建的个人博客网站。项目包含三个主要页面：首页（博客文章列表）、关于页面（博主信息）和联系页面（联系表单）。

## 技术栈

- **前端**: HTML5, CSS3, JavaScript
- **数据库**: Supabase (PostgreSQL)
- **部署**: Netlify

## 项目结构

```
/homework
  /css
    - style.css           # 全局样式
  /js
    - app.js              # 核心应用逻辑和Supabase配置
    - home.js             # 首页脚本
    - about.js            # 关于页面脚本
    - contact.js          # 联系页面脚本
    - config.js           # Supabase配置文件
  /images
    - avatar.png          # 头像图片
  /supabase
    - database.sql        # 数据库结构和示例数据
    - README.md           # Supabase设置指南
  - index.html            # 首页
  - about.html            # 关于页面
  - contact.html          # 联系页面
  - .gitignore            # Git忽略文件
  - netlify.toml          # Netlify配置文件
  - README.md             # 项目说明（当前文件）
  - TESTING.md            # 测试指南
```

## 功能特点

1. **响应式设计**: 适配不同屏幕尺寸的设备
2. **离线支持**: 包含模拟数据，即使在Supabase未连接时也能正常显示
3. **数据持久化**: 使用Supabase存储博客文章、教育背景和联系信息
4. **表单提交**: 联系表单支持发送消息到Supabase数据库

## Supabase 设置

1. 创建Supabase账户并新建项目
2. 在SQL编辑器中执行 `supabase/database.sql` 文件中的SQL语句
3. 获取项目的URL和匿名密钥
4. 在 `js/config.js` 文件中更新配置信息

## 本地开发

1. 克隆仓库到本地
2. 使用浏览器打开 `index.html` 即可查看

## 部署到Netlify

### 方法一：通过Netlify网站部署

1. 登录或注册Netlify账户
2. 点击「New site from Git」
3. 选择GitHub/GitLab/Bitbucket，授权访问您的仓库
4. 选择您的项目仓库
5. 确认构建设置：
   - 构建命令：留空
   - 发布目录：留空
6. 点击「Deploy site」

### 方法二：使用Netlify CLI部署

1. 安装Netlify CLI：`npm install -g netlify-cli`
2. 登录Netlify：`netlify login`
3. 在项目根目录初始化：`netlify init`
4. 按照提示完成设置
5. 部署站点：`netlify deploy --prod`

## 注意事项

1. 首次部署前请确保已更新 `js/config.js` 中的Supabase配置
2. 在Supabase中为表设置适当的Row Level Security (RLS)规则
3. 部署完成后，记得在Netlify设置中配置自定义域名（如果需要）