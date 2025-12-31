<?php
// backend/test_connection.php
require 'config/db.php';
require 'config/cors.php'; // Para ver esto bonito en el navegador si quieres

try {
    // Intentamos traer las transacciones
    $stmt = $pdo->query("SELECT * FROM transactions");
    $transacciones = $stmt->fetchAll();

    echo json_encode([
        "status" => "Exito",
        "mensaje" => "Conexión a MySQL exitosa 🚀",
        "datos" => $transacciones
    ]);
} catch (Exception $e) {
    echo json_encode([
        "status" => "Error",
        "mensaje" => "No se pudo conectar: " . $e->getMessage()
    ]);
}
?>