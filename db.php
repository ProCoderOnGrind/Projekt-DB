<?php
/**
 * SISTEMI I MENAXHIMIT TË SHKOLLËS (HERMANN GMEINER)
 * Konfigurimi dhe Lidhja me Databazën MySQL (PDO)
 */

// Kredencialet e databazës (Konfigurimi standard për XAMPP)
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', ''); // XAMPP zakonisht nuk ka fjalëkalim për root
define('DB_NAME', 'shkolla_db');

/**
 * Krijon dhe kthen një lidhje PDO me databazën.
 * 
 * @return PDO|null
 */
function getDatabaseConnection() {
    try {
        $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        return new PDO($dsn, DB_USER, DB_PASS, $options);
    } catch (PDOException $e) {
        // Mos printo gabimin e plotë të lidhjes në mënyrë të pasigurt në prodhim,
        // por për zhvillim lokal po kthejmë një mesazh të qartë JSON.
        header('Content-Type: application/json');
        echo json_encode([
            'status' => 'error',
            'type' => 'connection_failed',
            'message' => 'Lidhja me databazën dështoi. Sigurohuni që XAMPP MySQL është ndezur.',
            'error_detail' => $e->getMessage()
        ]);
        exit;
    }
}
?>
