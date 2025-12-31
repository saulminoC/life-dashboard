<?php
// backend/api/finance/delete.php
include_once '../../config/cors.php';
include_once '../../config/db.php';

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->id)) {
    try {
        $sql = "DELETE FROM transactions WHERE id = :id";
        $stmt = $pdo->prepare($sql);

        // Sanear el ID por seguridad
        $id = htmlspecialchars(strip_tags($data->id));

        if($stmt->execute([':id' => $id])) {
            echo json_encode(["message" => "Transacción eliminada"]);
        } else {
            throw new Exception("No se pudo eliminar");
        }
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => $e->getMessage()]);
    }
}
?>