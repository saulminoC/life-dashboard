<?php
// backend/api/habits/toggle.php
include_once '../../config/cors.php';
include_once '../../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->habit_id)) {
    try {
        // La magia de ON DUPLICATE KEY UPDATE
        $sql = "INSERT INTO habit_logs (habit_id, date, status) 
                VALUES (:habit_id, CURDATE(), :status) 
                ON DUPLICATE KEY UPDATE status = :status_update";
        
        $stmt = $pdo->prepare($sql);
        
        // Convertimos true/false de JS a 1/0 de MySQL
        $statusInt = $data->status ? 1 : 0;

        $stmt->execute([
            ':habit_id' => $data->habit_id,
            ':status' => $statusInt,
            ':status_update' => $statusInt
        ]);

        echo json_encode(["message" => "Estado actualizado"]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => $e->getMessage()]);
    }
}
?>