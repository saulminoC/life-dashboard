<?php
include_once '../../config/cors.php';
include_once '../../config/db.php';

try {
    // Traemos los últimos 30 registros ordenados por fecha (para la gráfica)
    $sql = "SELECT * FROM weight_logs ORDER BY date ASC LIMIT 30";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    $data = $stmt->fetchAll();

    echo json_encode($data);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>