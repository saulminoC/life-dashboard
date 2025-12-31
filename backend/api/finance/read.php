<?php
// backend/api/finance/read.php
include_once '../../config/cors.php'; // Permisos de seguridad
include_once '../../config/db.php';   // Conexión a la DB

try {
    // Seleccionamos las últimas 10 transacciones ordenadas por fecha
    $sql = "SELECT * FROM transactions ORDER BY date DESC LIMIT 10";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    $transactions = $stmt->fetchAll();

    // Devolvemos JSON puro
    echo json_encode($transactions);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>