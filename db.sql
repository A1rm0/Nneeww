
-- Create the database
CREATE DATABASE IF NOT EXISTS tokflow_db;
USE tokflow_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TikTok Accounts table
CREATE TABLE IF NOT EXISTS tiktok_accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    tiktok_username VARCHAR(100),
    avatar VARCHAR(255),
    connected TINYINT(1) DEFAULT 0,
    is_verified TINYINT(1) DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Videos table
CREATE TABLE IF NOT EXISTS videos (
    id VARCHAR(50) PRIMARY KEY,
    user_id INT NOT NULL,
    filename VARCHAR(255) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    caption TEXT,
    hashtags TEXT,
    status ENUM('pending', 'processing', 'ready', 'scheduled', 'published') DEFAULT 'pending',
    scheduled_date DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert default admin (password: admin123)
-- Note: In production, generate this hash using password_hash('admin123', PASSWORD_DEFAULT)
INSERT INTO users (username, password) VALUES ('admin', '$2y$10$8K9p6F3v7L0W9e8r7t6y5u4i3o2p1a0s9d8f7g6h5j4k3l2m1n0b');
