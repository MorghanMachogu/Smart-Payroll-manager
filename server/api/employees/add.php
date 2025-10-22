<?php
include_once "../../config/db.php";

$data = json_decode(file_get_contents("php://input"));

if (!empty($data->name) && !empty($data->email)) {
    $name = $conn->real_escape_string($data->name);
    $email = $conn->real_escape_string($data->email);
    $position = $conn->real_escape_string($data->position);
    $base_salary = $conn->real_escape_string($data->base_salary);
    $bonus = $conn->real_escape_string($data->bonus);
    $deductions = $conn->real_escape_string($data->deductions);

    $sql = "INSERT INTO employees (name, email, position, base_salary, bonus, deductions)
            VALUES ('$name', '$email', '$position', '$base_salary', '$bonus', '$deductions')";

    if ($conn->query($sql)) {
        echo json_encode(["success" => true, "message" => "Employee added successfully"]);
    } else {
        echo json_encode(["success" => false, "message" => "Error: " . $conn->error]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Name and Email are required"]);
}

$conn->close();
?>