<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include "config.php";

$user_id = $_POST["user_id"] ?? "";
$event_id = $_POST["event_id"] ?? "";
$comment = $_POST["comment"] ?? "";

if (empty($user_id) || empty($event_id) || empty($comment)) {
    echo json_encode([
        "status" => "error",
        "message" => "User ID, Event ID and comment are required"
    ]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO comments (user_id, event_id, comment) VALUES (?, ?, ?)"
);

mysqli_stmt_bind_param($stmt, "iis", $user_id, $event_id, $comment);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status" => "success",
        "message" => "Comment added successfully"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Failed to add comment"
    ]);
}

?>