-- phpMyAdmin SQL Dump
-- version 4.8.5
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: May 24, 2026 at 12:55 PM
-- Server version: 10.1.38-MariaDB
-- PHP Version: 7.3.3

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `cultureconnect_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `comments`
--

CREATE TABLE `comments` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `event_id` int(11) NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `comments`
--

INSERT INTO `comments` (`id`, `user_id`, `event_id`, `comment`, `created_at`) VALUES
(1, 1, 6, 'I am bringing my whole family! :)', '2026-05-23 05:33:07'),
(2, 2, 2, 'I am bringing my whole family!', '2026-05-23 11:46:33'),
(3, 1, 5, 'so excited!', '2026-05-23 14:02:07'),
(4, 1, 8, 'Can\'t wait to attend it! :)', '2026-05-24 05:46:52');

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `category` varchar(80) NOT NULL,
  `location` varchar(150) NOT NULL,
  `event_date` varchar(50) NOT NULL,
  `event_time` varchar(50) NOT NULL,
  `description` text NOT NULL,
  `image_name` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `title`, `category`, `location`, `event_date`, `event_time`, `description`, `image_name`, `created_at`) VALUES
(1, 'Eid Festival Sydney', 'Festival', 'Parramatta Park', '20 June 2026', '12:00 PM', 'A family-friendly Eid celebration with food stalls, cultural performances, kids activities and community networking.', 'eid.jpg', '2026-05-23 05:36:34'),
(2, 'Pakistani Cultural Night', 'Culture', 'Campbelltown Arts Centre', '5 July 2026', '6:00 PM', 'Celebrate Pakistani music, food, clothing, storytelling and community traditions.', 'culture.jpg', '2026-05-23 05:36:34'),
(3, 'Arabic Language Exchange', 'Language', 'Sydney CBD Library', '12 July 2026', '4:00 PM', 'A friendly meetup for beginners and fluent speakers to practise Arabic and meet new people.', 'language.jpg', '2026-05-23 05:36:34'),
(4, 'Holi Colour Celebration', 'Festival', 'Blacktown Showground', '15 March 2026', '11:00 AM', 'A joyful Holi celebration with colour throwing, music, dance, food stalls and family-friendly activities.', 'holi.jpg', '2026-05-23 05:36:34'),
(5, 'Diwali Lights Night', 'Festival', 'Parramatta Town Hall', '8 November 2026', '6:30 PM', 'Celebrate Diwali with lights, cultural performances, traditional sweets, music and community gathering.', 'diwali.jpg', '2026-05-23 05:36:34'),
(6, 'Lunar New Year Market', 'Community', 'Sydney Chinatown', '10 February 2026', '5:00 PM', 'A vibrant Lunar New Year market with food stalls, lanterns, cultural shows and local community vendors.', 'lunar.jpg', '2026-05-23 05:36:34'),
(7, 'Christmas Community Carols', 'Community', 'Campbelltown Civic Centre', '20 December 2026', '7:00 PM', 'A warm community carols evening with music, lights, family activities and festive food stalls.', 'christmas.jpg', '2026-05-23 05:36:34'),
(8, 'African Drumming Workshop', 'Workshop', 'Liverpool Community Hub', '18 August 2026', '3:00 PM', 'An interactive African drumming workshop where participants learn rhythms, culture and community music traditions.', 'african.jpg', '2026-05-23 05:36:34'),
(9, 'Durga Puja Celebration', 'Culture', 'Hurstville Community Centre', '25 October 2026', '4:00 PM', 'A cultural Durga Puja gathering with traditional performances, food, prayers, music and community celebration.', 'durga.jpg', '2026-05-23 05:36:34'),
(10, 'Turkish Food Night', 'Culture', 'Auburn Community Hall', '14 August 2026', '7:00 PM', 'Community Turkish food and music gathering', 'culture.jpg', '2026-05-23 06:17:33'),
(11, 'Japanese Sakura Festival', 'Festival', 'Auburn Botanical Gardens', '3 September 2026', '11:00 AM', 'Celebrate Japanese culture with cherry blossoms, traditional performances, street food, kimono displays and live music.', '1779532505_6a1182d90c2be.jpg', '2026-05-23 10:35:05'),
(12, 'Ramadan Night Market', 'Festival', 'Lakemba', '12 March 2027', '7:00 PM', 'Experience multicultural food stalls, lantern displays, live performances and community activities during Ramadan Night Market.', '1779602543_6a12946f0ee57.jpg', '2026-05-24 06:02:23');

-- --------------------------------------------------------

--
-- Table structure for table `rsvps`
--

CREATE TABLE `rsvps` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `event_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `rsvps`
--

INSERT INTO `rsvps` (`id`, `user_id`, `event_id`, `created_at`) VALUES
(1, 1, 6, '2026-05-23 05:20:52'),
(2, 1, 1, '2026-05-23 05:57:50'),
(3, 2, 2, '2026-05-23 11:46:13'),
(4, 1, 5, '2026-05-23 14:01:58'),
(5, 1, 8, '2026-05-24 05:45:04');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(120) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `role` varchar(20) DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `created_at`, `role`) VALUES
(1, 'Test User', 'test@gmail.com', '$2y$10$tEFFfFCMAec.GFA1WIcAHemnfJ4YkXEJjcFGDfIuKpnYIgMoOuHZW', '2026-05-23 04:44:07', 'user'),
(2, 'Ayesha', 'ayesha@gmail.com', '$2y$10$9.mJ/9w.zc9VoovEH.w3WeXmdv0FhnM2drcUzhdvdNQn1CW7a5Xle', '2026-05-23 10:50:40', 'admin');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `comments`
--
ALTER TABLE `comments`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `rsvps`
--
ALTER TABLE `rsvps`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `comments`
--
ALTER TABLE `comments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `rsvps`
--
ALTER TABLE `rsvps`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
