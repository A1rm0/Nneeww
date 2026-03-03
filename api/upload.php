<?php
require_once 'db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(403);
    ob_clean();
    exit(json_encode(['error' => 'Unauthorized']));
}

$target_dir = "../uploads/";

// Production check for upload directory
if (!file_exists($target_dir)) {
    if (!mkdir($target_dir, 0755, true)) {
        ob_clean();
        http_response_code(500);
        exit(json_encode(['success' => false, 'error' => 'Server error: Cannot create uploads directory. Check permissions.']));
    }
}

if (isset($_FILES['video'])) {
    $file = $_FILES['video'];
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    
    $allowed = ['mp4', 'mov', 'avi', 'mkv', 'webm'];
    if (!in_array($ext, $allowed)) {
        ob_clean();
        http_response_code(400);
        exit(json_encode(['success' => false, 'error' => 'Unsupported video format.']));
    }

    // Generate unique production-safe filename
    $new_name = time() . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
    $target_file = $target_dir . $new_name;

    if (move_uploaded_file($file['tmp_name'], $target_file)) {
        $url = "uploads/" . $new_name;
        ob_clean();
        echo json_encode(['success' => true, 'url' => $url, 'filename' => $file['name']]);
    } else {
        ob_clean();
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => 'File system error: Could not save the file.']));
    }
} else {
    ob_clean();
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'No file received. Check your server post_max_size setting.']));
}