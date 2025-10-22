<?php
include_once "../../config/db.php";

$id = $_GET['id'] ?? null;
$data = json_decode(file_get_contents("php://input"));

if ($id && !empty($data->name)) {
    $name = $conn->real_escape_string($data->name);
    $email = $conn->real_escape_string($data->email);
    $position = $conn->real_escape_string($data->position);
    $base_salary = $conn->real_escape_string($data->base_salary);
    $bonus = $conn->real_escape_string($data->bonus);
    $deductions = $conn->real_escape_string($data->deductions);

    $sql = "UPDATE employees SET 
                name='$name', email='$email', position='$position',
                base_salary='$base_salary', bonus='$bonus', deductions='$deductions'
            WHERE id='$id'";

    if ($conn->query($sql)) {
        echo json_encode(["success" => true, "message" => "Employee updated successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Error updating employee"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Invalid input or missing ID"]);
}

$conn->close();
?>