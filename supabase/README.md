# Supabase设置指南

## 项目概述
本博客网站使用Supabase作为后端服务和数据库存储。以下是如何在Supabase中设置项目并创建所需数据表的详细步骤。

## 步骤1：创建Supabase账户和项目
1. 访问 [Supabase官网](https://supabase.com/)
2. 注册一个新账户或登录现有账户
3. 点击"New Project"创建一个新项目
4. 为项目命名（例如："personal-blog"）
5. 设置强密码
6. 选择合适的区域
7. 点击"Create new project"按钮

## 步骤2：创建数据表
1. 项目创建完成后，进入SQL编辑器
2. 复制`database.sql`文件中的所有SQL语句
3. 将SQL语句粘贴到Supabase的SQL编辑器中
4. 点击"Run"按钮执行SQL脚本
5. 执行完成后，在左侧导航栏中查看创建的数据表

## 步骤3：配置访问权限
1. 在左侧导航栏中选择"Authentication"，启用Email/Password认证
2. 选择"Database" > "Policies"为每个表设置Row Level Security策略
3. 为每个表创建适当的策略：
   - `blog_posts`: 允许公开读取已发布的文章
   - `education`: 允许公开读取
   - `contact_info`: 允许公开读取
   - `contact_messages`: 允许公开插入消息，只允许管理员读取和更新

## 步骤4：获取API凭证
1. 点击左侧导航栏中的"Settings" > "API"
2. 复制"Project URL"和"Anon public key"
3. 将这些值更新到前端代码的`js/app.js`文件中：
   - 将`SUPABASE_URL`替换为Project URL
   - 将`SUPABASE_ANON_KEY`替换为Anon public key

## 数据表结构说明

### 1. blog_posts（博客文章表）
- `id`: 文章唯一标识符
- `title`: 文章标题
- `content`: 文章内容
- `excerpt`: 文章摘要
- `author`: 作者名称
- `created_at`: 创建时间
- `updated_at`: 更新时间
- `is_published`: 是否发布
- `tags`: 文章标签数组

### 2. education（教育背景表）
- `id`: 记录唯一标识符
- `institution`: 学校/机构名称
- `degree`: 学位
- `field_of_study`: 专业
- `start_date`: 开始日期
- `end_date`: 结束日期
- `description`: 描述
- `achievements`: 成就数组

### 3. contact_info（联系信息表）
- `id`: 记录唯一标识符
- `email`: 电子邮箱
- `phone`: 电话号码
- `address`: 地址
- `website`: 个人网站
- `github`: GitHub链接
- `linkedin`: LinkedIn链接
- `updated_at`: 更新时间

### 4. contact_messages（联系消息表）
- `id`: 消息唯一标识符
- `name`: 发送者姓名
- `email`: 发送者邮箱
- `subject`: 消息主题
- `message`: 消息内容
- `created_at`: 创建时间
- `is_read`: 是否已读
- `replied_at`: 回复时间

## 故障排除
如果在设置过程中遇到问题：
1. 确保所有SQL语句都正确执行
2. 检查Row Level Security策略是否正确设置
3. 验证API密钥和URL是否正确更新到前端代码中
4. 查看浏览器控制台是否有错误信息