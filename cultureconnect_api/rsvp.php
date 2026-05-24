<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include "config.php";

$user_id = $_POST["user_id"] ?? "";
$event_id = $_POST["event_id"] ?? "";

if (empty($user_id) || empty($event_id)) {
    echo json_encode([
        "status" => "error",
        "message" => "User ID and Event ID are required"
    ]);
    exit;
}

$check = mysqli_prepare($conn, "SELECT id FROM rsvps WHERE user_id = ? AND event_id = ?");
mysqli_stmt_bind_param($check, "ii", $user_id, $event_id);
mysqli_stmt_execute($check);
mysqli_stmt_store_result($check);

if (mysqli_stmt_num_rows($check) > 0) {
    echo json_encode([
        "status" => "error",
        "message" => "You already RSVP'd to this event"
    ]);
    exit;
}

$stmt = mysqli_prepare($conn, "INSERT INTO rsvps (user_id, event_id) VALUES (?, ?)");
mysqli_stmt_bind_param($stmt, "ii", $user_id, $event_id);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode([
        "status" => "success",
        "message" => "RSVP saved successfully"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Failed to save RSVP"
    ]);
}

?>