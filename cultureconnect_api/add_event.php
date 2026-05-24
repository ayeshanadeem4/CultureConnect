<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

error_reporting(0);

include "config.php";

$title = $_POST["title"] ?? "";
$category = $_POST["category"] ?? "";
$location = $_POST["location"] ?? "";
$event_date = $_POST["event_date"] ?? "";
$event_time = $_POST["event_time"] ?? "";
$description = $_POST["description"] ?? "";

if (empty($title) || empty($category) || empty($location) || empty($event_date) || empty($event_time) || empty($description)) {
    echo json_encode(["status" => "error", "message" => "All fields are required"]);
    exit;
}

if (!isset($_FILES["image"])) {
    echo json_encode(["status" => "error", "message" => "Please upload an image"]);
    exit;
}

$target_dir = __DIR__ . "/uploads/";

if (!is_dir($target_dir)) {
    mkdir($target_dir, 0777, true);
}

$original_name = basename($_FILES["image"]["name"]);
$extension = strtolower(pathinfo($original_name, PATHINFO_EXTENSION));

$allowed = ["jpg", "jpeg", "png"];

if (!in_array($extension, $allowed)) {
    echo json_encode(["status" => "error", "message" => "Only JPG and PNG images are allowed"]);
    exit;
}

$image_name = time() . "_" . uniqid() . "." . $extension;
$target_file = $target_dir . $image_name;

if (!move_uploaded_file($_FILES["image"]["tmp_name"], $target_file)) {
    echo json_encode(["status" => "error", "message" => "Image upload failed"]);
    exit;
}

$stmt = mysqli_prepare(
    $conn,
    "INSERT INTO events (title, category, location, event_date, event_time, description, image_name)
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);

mysqli_stmt_bind_param(
    $stmt,
    "sssssss",
    $title,
    $category,
    $location,
    $event_date,
    $event_time,
    $description,
    $image_name
);

if (mysqli_stmt_execute($stmt)) {
    echo json_encode(["status" => "success", "message" => "Event added successfully"]);
} else {
    echo json_encode(["status" => "error", "message" => "Failed to add event"]);
}

?>