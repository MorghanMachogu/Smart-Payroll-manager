<?php
include_once "../../config/db.php";

$id = $_GET['id'] ?? null;

if ($id) {
    $sql = "SELECT name, base_salary, bonus, deductions FROM employees WHERE id='$id'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        $emp = $result->fetch_assoc();
        $net_salary = ($emp['base_salary'] + $emp['bonus']) - $emp['deductions'];

        echo json_encode([
            "success" => true,
            "data" => [
                "name" => $emp['name'],
                "base_salary" => $emp['base_salary'],
                "bonus" => $emp['bonus'],
                "deductions" => $emp['deductions'],
                "net_salary" => $net_salary
            ]
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Employee not found"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Employee ID is required"]);
}

$conn->close();
?>