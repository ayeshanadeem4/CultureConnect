<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

include "config.php";

$event_id = $_GET["event_id"] ?? "";

if (empty($event_id)) {
    echo json_encode([]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "SELECT comments.id, comments.comment, comments.created_at, users.name
     FROM comments
     JOIN users ON comments.user_id = users.id
     WHERE comments.event_id = ?
     ORDER BY comments.created_at DESC"
);

mysqli_stmt_bind_param($stmt, "i", $event_id);
mysqli_stmt_execute($stmt);

$result = mysqli_stmt_get_result($stmt);

$comments = [];

while ($row = mysqli_fetch_assoc($result)) {
    $comments[] = $row;
}

echo json_encode($comments);

?>