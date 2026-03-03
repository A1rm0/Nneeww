# TokFlow Production Deployment - TikTok.GoEthio.net

This application is optimized for cPanel hosting environments.

## 🚀 Quick Start Deployment

1. **File Transfer**: 
   Upload the entire project folder to your server (e.g., `/public_html/tiktok/`).

2. **Database Setup**:
   - Go to **cPanel > MySQL® Databases**.
   - Create a database (e.g., `goethio_tokflow`).
   - Create a user, generate a strong password, and add the user to the database with **ALL PRIVILEGES**.
   - Go to **phpMyAdmin**, select your new database, and click **Import**. Upload the `db.sql` file.

3. **Configure Connection**:
   - Open `api/db.php` in the cPanel File Manager Editor.
   - Update `$db`, `$user`, and `$pass` with the credentials you just created.

4. **Environment Check**:
   - Ensure a folder named `uploads` exists in your root. 
   - Set `uploads` folder permissions to `755`.
   - Ensure the `.htaccess` file is present in the root to handle routing and file limits.

## 🛠 Usage
- **Login**: Use `admin` / `admin123`.
- **Gemini AI**: The app uses the Google Gemini API for captions. If captions don't generate, ensure your server has outbound access to Google APIs enabled.
- **Bulk Upload**: You can drag and drop multiple `.mp4` files. They will be stored securely on your server.
- **TikTok Sync**: Go to **Settings** to "Connect" your profile. This simulates the connection for the dashboard's management logic.

## 📝 Important Notes
- **PHP Version**: Recommended PHP 7.4 or 8.x.
- **File Limits**: cPanel default is often 2MB. Your `.htaccess` tries to override this to 1024MB, but if uploads fail, ask your host to increase `upload_max_filesize` in the PHP Selector.
