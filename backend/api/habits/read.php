<?php
// backend/api/habits/read.php
include_once '../../config/cors.php';
include_once '../../config/db.php';

try {
    // Esta consulta es la clave: Une los hábitos con el log DE HOY (CURDATE)
    $sql = "SELECT 
                h.id, 
                h.name, 
                h.target_per_week,
                COALESCE(l.status, 0) as completed -- Si es null, ponle 0
            FROM habits h
            LEFT JOIN habit_logs l ON h.id = l.habit_id AND l.date = CURDATE()
            WHERE h.is_active = 1";

    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    $habits = $stmt->fetchAll();

    echo json_encode($habits);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}
?>