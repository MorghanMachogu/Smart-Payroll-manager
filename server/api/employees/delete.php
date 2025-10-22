<?php
include_once "../../config/db.php";

$id = $_GET['id'] ?? null;

if ($id) {
    $sql = "DELETE FROM employees WHERE id='$id'";
    if ($conn->query($sql)) {
        echo json_encode(["success" => true, "message" => "Employee deleted successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Error deleting employee"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Employee ID not provided"]);
}

$conn->close();
?>