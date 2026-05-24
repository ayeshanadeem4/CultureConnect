<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include "config.php";

$user_id = $_GET["user_id"] ?? "";

if (empty($user_id)) {
    echo json_encode([]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "SELECT events.*
     FROM rsvps
     JOIN events ON rsvps.event_id = events.id
     WHERE rsvps.user_id = ?
     ORDER BY rsvps.created_at DESC"
);

mysqli_stmt_bind_param($stmt, "i", $user_id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);

$events = [];

while ($row = mysqli_fetch_assoc($result)) {
    $events[] = $row;
}

echo json_encode($events);

?>