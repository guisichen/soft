-- Supabase数据库表创建脚本
-- 本文件包含博客网站所需的所有数据表创建语句

-- 1. 创建博客文章表 (blog_posts)
CREATE TABLE blog_posts (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  excerpt VARCHAR(500),
  author VARCHAR(100) DEFAULT '博主',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE,
  is_published BOOLEAN DEFAULT true,
  tags TEXT[]
);

-- 为博客文章表创建索引，提高查询性能
CREATE INDEX idx_blog_posts_created_at ON blog_posts(created_at);
CREATE INDEX idx_blog_posts_is_published ON blog_posts(is_published);

-- 插入示例博客文章数据
INSERT INTO blog_posts (title, content, excerpt, tags) VALUES
('欢迎来到我的个人博客', 
 '这是我的第一篇博客文章。在这个博客中，我将分享我的学习心得、技术见解和生活感悟。我热爱编程和技术，希望通过这个平台与大家交流分享。',
 '欢迎来到我的个人博客，这里将分享我的学习心得和技术见解。', 
 ARRAY['介绍', '博客']
),
('学习Web开发的一些心得', 
 '在学习Web开发的过程中，我积累了一些经验和心得。首先，基础知识非常重要，HTML、CSS和JavaScript是构建现代网站的基础。其次，实践是最好的学习方式，通过实际项目可以巩固所学知识。最后，要保持学习的热情，Web技术发展迅速，需要不断更新自己的知识。',
 '分享学习Web开发过程中的经验和心得。',
 ARRAY['Web开发', '学习心得']
);

-- 2. 创建教育背景表 (education)
CREATE TABLE education (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  institution VARCHAR(255) NOT NULL,
  degree VARCHAR(100) NOT NULL,
  field_of_study VARCHAR(150) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE,
  description TEXT,
  achievements TEXT[]
);

-- 为教育背景表创建索引
CREATE INDEX idx_education_end_date ON education(end_date DESC);

-- 插入示例教育背景数据
INSERT INTO education (institution, degree, field_of_study, start_date, end_date, description) VALUES
('XX大学', '学士学位', '计算机科学与技术', '2018-09-01', '2022-06-30', 
 '主修课程：数据结构、算法分析、计算机网络、数据库原理、操作系统等。'),
('XX技术学院', '硕士学位', '软件工程', '2022-09-01', '2025-06-30', 
 '主要研究方向：Web应用开发、云计算技术。');

-- 3. 创建联系信息表 (contact_info)
CREATE TABLE contact_info (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  website VARCHAR(100),
  github VARCHAR(100),
  linkedin VARCHAR(100),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 插入示例联系信息
INSERT INTO contact_info (email, phone, address, github) VALUES
('example@example.com', '13800138000', '中国 北京', 'https://github.com/example');

-- 4. 创建联系消息表 (contact_messages)
CREATE TABLE contact_messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_read BOOLEAN DEFAULT false,
  replied_at TIMESTAMP WITH TIME ZONE
);

-- 为联系消息表创建索引
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at DESC);
CREATE INDEX idx_contact_messages_is_read ON contact_messages(is_read);

-- 授权规则设置说明：
-- 1. 对于blog_posts表，允许所有用户读取已发布的文章
-- 2. 对于education表，允许所有用户读取
-- 3. 对于contact_info表，允许所有用户读取
-- 4. 对于contact_messages表，允许所有用户插入，只允许管理员读取和更新

-- 注意：在Supabase控制台中，需要设置适当的Row Level Security (RLS)策略
-- 以下是建议的RLS策略设置：

-- blog_posts表RLS策略：
-- CREATE POLICY "允许公开读取已发布文章" ON blog_posts
--   FOR SELECT TO public
--   USING (is_published = true);

-- education表RLS策略：
-- CREATE POLICY "允许公开读取教育背景" ON education
--   FOR SELECT TO public;

-- contact_info表RLS策略：
-- CREATE POLICY "允许公开读取联系信息" ON contact_info
--   FOR SELECT TO public;

-- contact_messages表RLS策略：
-- CREATE POLICY "允许公开插入消息" ON contact_messages
--   FOR INSERT TO public
--   WITH CHECK (true);

-- 创建完表后，请确保在Supabase控制台中：
-- 1. 启用各个表的Row Level Security
-- 2. 设置适当的访问策略
-- 3. 复制项目的URL和匿名密钥，并更新前端代码中的SUPABASE_URL和SUPABASE_ANON_KEY常量