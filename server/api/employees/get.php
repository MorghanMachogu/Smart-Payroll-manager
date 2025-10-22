<?php
include_once "../../config/db.php";

$sql = "SELECT * FROM employees ORDER BY id DESC";
$result = $conn->query($sql);

$employees = [];
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $employees[] = $row;
    }
}

echo json_encode(["success" => true, "data" => $employees]);
$conn->close();
?>