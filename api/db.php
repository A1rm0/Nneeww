<?php
/**
 * TOKFLOW PRODUCTION DATABASE CONFIG
 * Location: TikTok.GoEthio.net
 */
ob_start();
error_reporting(0);
ini_set('display_errors', 0);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

// --- EDIT THESE SETTINGS FOR YOUR CPANEL DB ---
$host = 'localhost';
$db   = 'tokflow_db';         // Your Database Name
$user = 'root';               // Your Database Username
$pass = '';                   // Your Database Password
// ----------------------------------------------

$charset = 'utf8mb4';
$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
     $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
     ob_clean();
     http_response_code(500);
     echo json_encode(['error' => 'Database connection failed. Please check api/db.php credentials.']);
     exit;
}

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}