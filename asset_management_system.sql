-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jan 05, 2026 at 01:56 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `asset_management_system`
--

-- --------------------------------------------------------

--
-- Table structure for table `activity_logs`
--

CREATE TABLE `activity_logs` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `action` varchar(255) NOT NULL,
  `entity_type` varchar(100) DEFAULT NULL,
  `entity_id` int(11) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `activity_logs`
--

INSERT INTO `activity_logs` (`id`, `user_id`, `action`, `entity_type`, `entity_id`, `description`, `ip_address`, `user_agent`, `created_at`) VALUES
(1, 4, 'user_created', 'user', 4, 'New user registered: drewmalubag9@gmail.com', NULL, NULL, '2025-12-14 06:40:33'),
(2, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-14 06:40:52'),
(3, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-14 06:41:51'),
(4, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-14 06:42:27'),
(5, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-14 06:48:02'),
(6, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-14 07:00:22'),
(7, 5, 'logout', 'user', 5, 'User logged out', NULL, NULL, '2025-12-14 07:03:03'),
(8, 6, 'user_created', 'user', 6, 'New user registered: vincebautista11@gmail.com', NULL, NULL, '2025-12-14 07:03:45'),
(9, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-14 07:03:50'),
(10, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-14 07:20:04'),
(11, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-14 07:20:18'),
(12, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-14 07:20:43'),
(13, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-14 07:20:57'),
(14, 5, 'logout', 'user', 5, 'User logged out', NULL, NULL, '2025-12-14 11:05:43'),
(15, 7, 'user_created', 'user', 7, 'New user registered: custodian123@psu.edu.ph', NULL, NULL, '2025-12-14 11:07:28'),
(16, 7, 'login', 'user', 7, 'User logged in', NULL, NULL, '2025-12-14 11:07:38'),
(17, 7, 'logout', 'user', 7, 'User logged out', NULL, NULL, '2025-12-14 11:17:16'),
(18, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-14 11:17:26'),
(19, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-14 11:17:30'),
(20, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-14 11:17:48'),
(21, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-14 11:19:53'),
(22, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-14 11:20:00'),
(23, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-14 11:36:21'),
(24, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-14 11:37:19'),
(25, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-14 11:37:27'),
(26, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-14 11:38:19'),
(27, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-14 11:38:25'),
(28, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-14 12:29:07'),
(29, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-18 11:37:26'),
(30, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-18 11:42:43'),
(31, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-18 11:43:15'),
(32, 6, 'create_asset', 'asset', 9, 'Created asset: Aircon', NULL, NULL, '2025-12-18 11:44:58'),
(33, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-18 13:46:24'),
(34, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-18 13:52:58'),
(35, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-18 13:54:15'),
(36, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-18 13:54:20'),
(37, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-18 13:54:49'),
(38, 8, 'user_created', 'user', 8, 'New user registered: 22UR0691@psu.edu.ph', NULL, NULL, '2025-12-18 13:55:50'),
(39, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-18 13:55:59'),
(40, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-18 14:05:41'),
(41, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-18 14:05:45'),
(42, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-18 14:06:03'),
(43, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-18 14:06:20'),
(44, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-18 14:19:47'),
(45, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-18 14:21:47'),
(46, 9, 'user_created', 'user', 9, 'New user registered: kristopherpasaron12@gmail.com', NULL, NULL, '2025-12-18 14:22:34'),
(47, 9, 'login', 'user', 9, 'User logged in', NULL, NULL, '2025-12-18 14:22:44'),
(48, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-19 06:04:43'),
(49, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-19 06:08:22'),
(50, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 06:08:27'),
(51, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 06:15:19'),
(52, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 06:15:27'),
(53, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 06:17:58'),
(54, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 06:18:03'),
(55, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 06:19:15'),
(56, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-19 06:19:25'),
(57, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-19 06:19:28'),
(58, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 06:19:34'),
(59, 8, 'create_maintenance', 'maintenance_schedule', 5, 'Created maintenance schedule for asset ID: 9', NULL, NULL, '2025-12-19 06:20:57'),
(60, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 06:23:00'),
(61, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 06:23:06'),
(62, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 06:29:19'),
(63, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 06:29:32'),
(64, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 06:29:57'),
(65, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-19 06:30:13'),
(66, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-19 06:32:59'),
(67, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 06:33:11'),
(68, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 06:33:21'),
(69, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 06:33:26'),
(70, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 06:43:08'),
(71, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 06:43:14'),
(72, 6, 'create_maintenance', 'maintenance_schedule', 6, 'Created maintenance schedule for asset ID: 3', NULL, NULL, '2025-12-19 06:47:47'),
(73, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 06:48:00'),
(74, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 06:48:07'),
(75, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 07:23:22'),
(76, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 07:23:26'),
(77, 6, 'create_maintenance', 'maintenance_schedule', 7, 'Created maintenance schedule for asset ID: 6', NULL, NULL, '2025-12-19 07:23:49'),
(78, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 07:24:00'),
(79, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 07:24:06'),
(80, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 07:28:25'),
(81, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-19 07:28:32'),
(82, 5, 'logout', 'user', 5, 'User logged out', NULL, NULL, '2025-12-19 07:46:00'),
(83, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-19 08:06:24'),
(84, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-19 08:06:36'),
(85, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-19 08:06:47'),
(86, 6, 'update_asset', 'asset', 9, 'Updated asset: Aircon', NULL, NULL, '2025-12-19 08:23:41'),
(87, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-19 08:23:57'),
(88, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-19 08:24:04'),
(89, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-19 08:26:43'),
(90, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 08:27:19'),
(91, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 08:29:33'),
(92, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-19 08:29:36'),
(93, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-19 08:38:45'),
(94, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-19 08:38:57'),
(95, 8, 'complete_maintenance', 'maintenance_schedule', 5, 'Completed maintenance for asset: Aircon', NULL, NULL, '2025-12-19 09:09:56'),
(96, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-19 09:11:09'),
(97, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-19 09:11:16'),
(98, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-29 10:37:11'),
(99, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-29 10:53:11'),
(100, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-29 10:53:18'),
(101, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-29 11:18:31'),
(102, 4, 'login', 'user', 4, 'User logged in', NULL, NULL, '2025-12-29 11:18:38'),
(103, 4, 'logout', 'user', 4, 'User logged out', NULL, NULL, '2025-12-29 11:20:23'),
(104, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-29 11:20:30'),
(105, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-29 11:25:40'),
(106, 7, 'login', 'user', 7, 'User logged in', NULL, NULL, '2025-12-29 11:25:50'),
(107, 7, 'logout', 'user', 7, 'User logged out', NULL, NULL, '2025-12-29 11:26:10'),
(108, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-29 11:26:16'),
(109, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-29 11:28:21'),
(110, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-29 11:28:32'),
(111, 6, 'create_maintenance', 'maintenance_schedule', 8, 'Created maintenance schedule for asset ID: 9', NULL, NULL, '2025-12-29 12:35:17'),
(112, 6, 'update_asset_status', 'asset', 9, 'Set asset status to maintenance when maintenance schedule was created', NULL, NULL, '2025-12-29 12:35:17'),
(113, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-29 12:35:22'),
(114, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-29 12:35:26'),
(115, 8, 'complete_maintenance', 'maintenance_schedule', 8, 'Completed maintenance for asset: Aircon', NULL, NULL, '2025-12-29 12:35:51'),
(116, 8, 'update_asset_status', 'asset', 9, 'Set asset status to available after maintenance completion', NULL, NULL, '2025-12-29 12:35:51'),
(117, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-29 12:36:00'),
(118, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-29 12:36:08'),
(119, 5, 'logout', 'user', 5, 'User logged out', NULL, NULL, '2025-12-29 12:40:40'),
(120, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-29 12:40:45'),
(121, 6, 'update_asset', 'asset', 1, 'Updated asset: Dell Desktop Computer', NULL, NULL, '2025-12-29 12:48:55'),
(122, 6, 'update_asset', 'asset', 2, 'Updated asset: HP LaserJet Printer', NULL, NULL, '2025-12-29 12:49:06'),
(123, 6, 'update_asset', 'asset', 9, 'Updated asset: Aircon', NULL, NULL, '2025-12-29 12:49:18'),
(124, 6, 'update_asset', 'asset', 9, 'Updated asset: Aircon', NULL, NULL, '2025-12-29 13:14:28'),
(125, 6, 'update_asset', 'asset', 7, 'Updated asset: Air Conditioning Unit', NULL, NULL, '2025-12-29 13:14:50'),
(126, 6, 'update_asset', 'asset', 3, 'Updated asset: Epson Projector', NULL, NULL, '2025-12-29 13:45:43'),
(127, 6, 'update_asset', 'asset', 4, 'Updated asset: Laboratory Microscope', NULL, NULL, '2025-12-29 13:55:47'),
(128, 6, 'update_asset', 'asset', 5, 'Updated asset: Cisco Network Switch', NULL, NULL, '2025-12-29 13:58:39'),
(129, 6, 'update_asset', 'asset', 6, 'Updated asset: Office Desk', NULL, NULL, '2025-12-29 14:02:56'),
(130, 6, 'update_asset', 'asset', 8, 'Updated asset: Basketball Equipment Set', NULL, NULL, '2025-12-29 14:05:53'),
(131, 6, 'create_maintenance', 'maintenance_schedule', 9, 'Created maintenance schedule for asset ID: 2', NULL, NULL, '2025-12-29 14:07:34'),
(132, 6, 'update_asset_status', 'asset', 2, 'Set asset status to maintenance when maintenance schedule was created', NULL, NULL, '2025-12-29 14:07:34'),
(133, 6, 'create_maintenance', 'maintenance_schedule', 10, 'Created maintenance schedule for asset ID: 8', NULL, NULL, '2025-12-29 14:10:06'),
(134, 6, 'update_asset_status', 'asset', 8, 'Set asset status to maintenance when maintenance schedule was created', NULL, NULL, '2025-12-29 14:10:06'),
(135, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-29 14:13:38'),
(136, 8, 'login', 'user', 8, 'User logged in', NULL, NULL, '2025-12-29 14:13:45'),
(137, 8, 'logout', 'user', 8, 'User logged out', NULL, NULL, '2025-12-29 14:36:33'),
(138, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-29 14:36:53'),
(139, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-29 14:41:48'),
(140, 6, 'create_asset', 'asset', 10, 'Created asset: Confetti', NULL, NULL, '2025-12-29 14:47:08'),
(141, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-29 14:48:54'),
(142, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-29 14:49:08'),
(143, 5, 'logout', 'user', 5, 'User logged out', NULL, NULL, '2025-12-29 14:52:46'),
(144, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-29 14:52:53'),
(145, 5, 'logout', 'user', 5, 'User logged out', NULL, NULL, '2025-12-29 15:27:50'),
(146, 6, 'login', 'user', 6, 'User logged in', NULL, NULL, '2025-12-29 15:28:06'),
(147, 6, 'logout', 'user', 6, 'User logged out', NULL, NULL, '2025-12-29 15:30:15'),
(148, 5, 'login', 'user', 5, 'User logged in', NULL, NULL, '2025-12-29 15:30:30'),
(149, 5, 'update_department', 'department', 5, 'Updated department: Administrative Office', NULL, NULL, '2025-12-29 15:30:41'),
(150, 5, 'update_department', 'department', 3, 'Updated department: College of Business Administration', NULL, NULL, '2025-12-29 15:30:49'),
(151, 5, 'update_department', 'department', 4, 'Updated department: College of Education', NULL, NULL, '2025-12-29 15:30:54'),
(152, 5, 'update_department', 'department', 4, 'Updated department: College of Education', NULL, NULL, '2025-12-29 15:31:03'),
(153, 5, 'update_department', 'department', 2, 'Updated department: College of Information Technology', NULL, NULL, '2025-12-29 15:31:08'),
(154, 5, 'update_department', 'department', 6, 'Updated department: Library Services', NULL, NULL, '2025-12-29 15:31:13');

-- --------------------------------------------------------

--
-- Table structure for table `assets`
--

CREATE TABLE `assets` (
  `id` int(11) NOT NULL,
  `asset_code` varchar(100) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `category_id` int(11) NOT NULL,
  `department_id` int(11) NOT NULL,
  `assigned_to` int(11) DEFAULT NULL,
  `purchase_date` date DEFAULT NULL,
  `purchase_cost` decimal(15,2) DEFAULT NULL,
  `supplier` varchar(255) DEFAULT NULL,
  `warranty_expiry` date DEFAULT NULL,
  `location` varchar(255) DEFAULT NULL,
  `status` enum('available','in_use','maintenance','disposed','lost') DEFAULT 'available',
  `condition_rating` enum('excellent','good','fair','poor') DEFAULT 'good',
  `image_url` varchar(500) DEFAULT NULL,
  `serial_number` varchar(255) DEFAULT NULL,
  `model` varchar(255) DEFAULT NULL,
  `brand` varchar(255) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `assets`
--

INSERT INTO `assets` (`id`, `asset_code`, `name`, `description`, `category_id`, `department_id`, `assigned_to`, `purchase_date`, `purchase_cost`, `supplier`, `warranty_expiry`, `location`, `status`, `condition_rating`, `image_url`, `serial_number`, `model`, `brand`, `notes`, `created_at`, `updated_at`) VALUES
(1, 'PSU-2024-001', 'Dell Desktop Computer', 'Intel Core i7, 16GB RAM, 512GB SSD', 1, 2, NULL, '2024-01-14', 45000.00, 'Dell Philippines', NULL, 'Computer Lab 1', 'in_use', 'excellent', '/uploads/1767012535292-wvp2qg.jpeg', 'DL123456', 'Optiplex 7090', 'Dell', NULL, '2025-12-14 06:09:08', '2025-12-29 12:48:55'),
(2, 'PSU-2024-002', 'HP LaserJet Printer', 'Monochrome laser printer', 10, 1, NULL, '2024-02-19', 18000.00, 'HP Store', NULL, 'Admin Office', 'maintenance', 'good', '/uploads/1767012546710-u37sfh.jpeg', 'HP789012', 'LaserJet Pro M404dn', 'HP', NULL, '2025-12-14 06:09:08', '2025-12-29 14:07:34'),
(3, 'PSU-2024-003', 'Epson Projector', '4K resolution projector', 4, 1, NULL, '2024-03-09', 35000.00, 'Epson Center', NULL, 'Room 301', 'in_use', 'excellent', '/uploads/1767015943550-bbymfr.jpeg', 'EP345678', 'EB-2250U', 'Epson', NULL, '2025-12-14 06:09:08', '2025-12-29 13:45:43'),
(4, 'PSU-2024-004', 'Laboratory Microscope', 'Digital microscope with camera', 2, 1, NULL, '2024-01-24', 75000.00, 'Science Equipment Co.', NULL, 'Biology Lab', 'available', 'excellent', '/uploads/1767016547337-oltbc5.jpeg', 'MIC901234', 'BX53', 'Olympus', NULL, '2025-12-14 06:09:08', '2025-12-29 13:55:47'),
(5, 'PSU-2024-005', 'Cisco Network Switch', '24-port gigabit switch', 5, 2, NULL, '2024-02-14', 28000.00, 'Cisco Distributor', NULL, 'Server Room', 'in_use', 'excellent', '/uploads/1767016719193-ywz8ke.jpeg', 'CS567890', 'Catalyst 2960', 'Cisco', NULL, '2025-12-14 06:09:08', '2025-12-29 13:58:39'),
(6, 'PSU-2024-006', 'Office Desk', 'Executive office desk with drawers', 3, 5, NULL, '2023-11-19', 12000.00, 'Office Furniture Plus', NULL, 'Admin Office 2', 'available', 'good', '/uploads/1767016976876-f9oqc6.jpeg', 'OD112233', 'Executive Desk', 'Standard', NULL, '2025-12-14 06:09:08', '2025-12-29 14:02:56'),
(7, 'PSU-2024-007', 'Portable Air Conditioning Unit', '2.5HP split type aircon', 7, 1, NULL, '2024-01-04', 32000.00, 'Carrier Philippines', NULL, 'Faculty Room', 'in_use', 'good', '/uploads/1767014090763-eobuug.png', 'AC445566', 'Split Type 2.5HP', 'Carrier', NULL, '2025-12-14 06:09:08', '2025-12-29 13:14:50'),
(8, 'PSU-2024-008', 'Basketball Equipment Set', 'Complete basketball training set', 8, 4, NULL, '2024-02-29', 15000.00, 'Sports Central', NULL, 'Gym Storage', 'maintenance', 'good', '/uploads/1767017153585-v509v6.jpeg', 'BB778899', 'Training Set Pro', 'Spalding', NULL, '2025-12-14 06:09:08', '2025-12-29 14:10:06'),
(9, 'PSU-2025-09', 'Smart Aircondition System', 'asdasdsadadsadad', 2, 5, NULL, '2025-12-17', 50000.00, 'GreenHills', '2025-12-28', 'SAC BUILDING', 'available', 'good', '/uploads/1767012558790-sanu75.jpeg', NULL, NULL, NULL, 'Clean and Precise', '2025-12-18 11:44:58', '2025-12-29 13:14:28'),
(10, 'PSU-2025-9999', 'Confetti', 'adasdadasadas', 3, 5, NULL, '2025-12-29', 5980.00, 'GreenHills', '2025-12-29', 'Urdaneta City', 'in_use', 'good', '/uploads/1767019628254-ruxcl2.png', '213asdasdas', 'Linda Baloons', 'Tagto', 'dffsfsdfsfsf', '2025-12-29 14:47:08', '2025-12-29 14:47:08');

-- --------------------------------------------------------

--
-- Table structure for table `asset_categories`
--

CREATE TABLE `asset_categories` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `asset_categories`
--

INSERT INTO `asset_categories` (`id`, `name`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Computer Equipment', 'Desktop computers, laptops, and related peripherals', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(2, 'Laboratory Equipment', 'Scientific and technical laboratory equipment', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(3, 'Furniture', 'Office and classroom furniture', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(4, 'Audio-Visual Equipment', 'Projectors, screens, speakers, and AV systems', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(5, 'Networking Equipment', 'Routers, switches, access points, and network infrastructure', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(6, 'Vehicles', 'University-owned vehicles and transportation equipment', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(7, 'Building Equipment', 'HVAC, generators, and building maintenance equipment', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(8, 'Sports Equipment', 'Athletic and sports-related equipment', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(9, 'Medical Equipment', 'Health center and clinic equipment', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(10, 'Office Equipment', 'Printers, scanners, copiers, and office machines', '2025-12-14 06:09:08', '2025-12-14 06:09:08');

-- --------------------------------------------------------

--
-- Table structure for table `asset_transfers`
--

CREATE TABLE `asset_transfers` (
  `id` int(11) NOT NULL,
  `asset_id` int(11) NOT NULL,
  `from_department_id` int(11) DEFAULT NULL,
  `to_department_id` int(11) NOT NULL,
  `from_user_id` int(11) DEFAULT NULL,
  `to_user_id` int(11) DEFAULT NULL,
  `transfer_date` date NOT NULL,
  `approved_by` int(11) DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `status` enum('pending','approved','rejected','completed') DEFAULT 'pending',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `departments`
--

CREATE TABLE `departments` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `code` varchar(50) NOT NULL,
  `head_user_id` int(11) DEFAULT NULL,
  `building` varchar(255) DEFAULT NULL,
  `contact_email` varchar(255) DEFAULT NULL,
  `contact_phone` varchar(50) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `departments`
--

INSERT INTO `departments` (`id`, `name`, `code`, `head_user_id`, `building`, `contact_email`, `contact_phone`, `created_at`, `updated_at`) VALUES
(1, 'College of Engineering', 'COE', 2, 'Engineering Building', 'engineering@psu.edu.ph', '075-555-0001', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(2, 'College of Information Technology', 'CIT', 2, 'IT Building', 'cit@psu.edu.ph', '075-555-0002', '2025-12-14 06:09:08', '2025-12-29 15:31:08'),
(3, 'College of Business Administration', 'CBA', 2, 'Business Building', 'cba@psu.edu.ph', '075-555-0003', '2025-12-14 06:09:08', '2025-12-29 15:30:49'),
(4, 'College of Education', 'COED', 2, 'Education Building', 'coed@psu.edu.ph', '075-555-0004', '2025-12-14 06:09:08', '2025-12-29 15:31:03'),
(5, 'Administrative Office', 'ADMIN', 5, 'Main Building', 'admin@psu.edu.ph', '075-555-0005', '2025-12-14 06:09:08', '2025-12-29 15:30:41'),
(6, 'Library Services', 'LIB', 2, 'Library Building', 'library@psu.edu.ph', '075-555-0006', '2025-12-14 06:09:08', '2025-12-29 15:31:13');

-- --------------------------------------------------------

--
-- Table structure for table `maintenance_history`
--

CREATE TABLE `maintenance_history` (
  `id` int(11) NOT NULL,
  `asset_id` int(11) NOT NULL,
  `maintenance_schedule_id` int(11) DEFAULT NULL,
  `maintenance_type` enum('preventive','corrective','predictive','inspection') DEFAULT 'preventive',
  `performed_date` date NOT NULL,
  `performed_by` int(11) DEFAULT NULL,
  `description` text NOT NULL,
  `cost` decimal(15,2) DEFAULT NULL,
  `parts_replaced` text DEFAULT NULL,
  `downtime_hours` decimal(8,2) DEFAULT NULL,
  `next_maintenance_date` date DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `maintenance_history`
--

INSERT INTO `maintenance_history` (`id`, `asset_id`, `maintenance_schedule_id`, `maintenance_type`, `performed_date`, `performed_by`, `description`, `cost`, `parts_replaced`, `downtime_hours`, `next_maintenance_date`, `notes`, `created_at`) VALUES
(1, 1, NULL, 'preventive', '2024-06-15', 3, 'System cleaning, thermal paste replacement, software updates', 500.00, NULL, 2.00, '2024-12-15', NULL, '2025-12-14 06:09:08'),
(2, 2, NULL, 'corrective', '2024-08-10', 3, 'Replaced toner cartridge and performed print head cleaning', 2500.00, NULL, 1.00, '2025-02-10', NULL, '2025-12-14 06:09:08'),
(3, 3, NULL, 'preventive', '2024-09-20', 3, 'Replaced projector lamp, cleaned air filters', 8000.00, NULL, 3.00, '2025-03-20', NULL, '2025-12-14 06:09:08'),
(4, 9, 5, 'inspection', '2025-12-19', 8, 'Paayos po. Urgent may sira na yung air intake', 5000.00, NULL, NULL, NULL, NULL, '2025-12-19 09:09:56'),
(5, 9, 8, 'predictive', '2025-12-29', 8, 'sdasdadadaasda', 899999.00, NULL, NULL, NULL, NULL, '2025-12-29 12:35:51');

-- --------------------------------------------------------

--
-- Table structure for table `maintenance_schedules`
--

CREATE TABLE `maintenance_schedules` (
  `id` int(11) NOT NULL,
  `asset_id` int(11) NOT NULL,
  `maintenance_type` enum('preventive','corrective','predictive','inspection') DEFAULT 'preventive',
  `scheduled_date` date NOT NULL,
  `completed_date` date DEFAULT NULL,
  `assigned_to` int(11) DEFAULT NULL,
  `priority` enum('low','medium','high','urgent') DEFAULT 'medium',
  `status` enum('scheduled','in_progress','completed','cancelled') DEFAULT 'scheduled',
  `description` text DEFAULT NULL,
  `cost` decimal(15,2) DEFAULT NULL,
  `notes` text DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `maintenance_schedules`
--

INSERT INTO `maintenance_schedules` (`id`, `asset_id`, `maintenance_type`, `scheduled_date`, `completed_date`, `assigned_to`, `priority`, `status`, `description`, `cost`, `notes`, `created_by`, `created_at`, `updated_at`) VALUES
(1, 1, 'preventive', '2024-12-20', NULL, 3, 'medium', 'scheduled', 'Regular system cleaning and software updates', NULL, NULL, 1, '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(2, 3, 'preventive', '2024-12-25', NULL, 3, 'medium', 'scheduled', 'Lamp and filter inspection', NULL, NULL, 1, '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(3, 5, 'inspection', '2025-01-10', NULL, 3, 'low', 'scheduled', 'Network equipment health check', NULL, NULL, 1, '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(4, 7, 'preventive', '2024-12-30', NULL, 3, 'high', 'scheduled', 'Filter cleaning and refrigerant check', NULL, NULL, 1, '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(5, 9, 'inspection', '2025-12-19', '2025-12-19', 8, 'urgent', 'completed', 'Paayos po. Urgent may sira na yung air intake', 5000.00, 'adaadasdsaadadadasdadad', 8, '2025-12-19 06:20:57', '2025-12-19 09:09:56'),
(6, 3, 'corrective', '2025-12-19', NULL, 8, 'high', 'scheduled', 'fsfsdfsfsdfsfs', 60000.00, 'fgdgdfgdfgdgdf', 6, '2025-12-19 06:47:47', '2025-12-19 06:47:47'),
(7, 6, 'corrective', '2025-12-19', NULL, 8, 'high', 'scheduled', 'adddadasdasd', 50000000.00, 'dsdsadsdadasdas', 6, '2025-12-19 07:23:49', '2025-12-19 07:23:49'),
(8, 9, 'predictive', '2025-12-29', '2025-12-29', 8, 'high', 'completed', 'sdasdadadaasda', 899999.00, 'asasdadadadada', 6, '2025-12-29 12:35:17', '2025-12-29 12:35:51'),
(9, 2, 'preventive', '2025-12-30', NULL, 8, 'medium', 'scheduled', 'dsfsfdssfdsfsfsdf', 1200.00, 'dfgdddgdgdgdgdfgdf', 6, '2025-12-29 14:07:34', '2025-12-29 14:07:34'),
(10, 8, 'inspection', '2025-12-31', NULL, 8, 'low', 'scheduled', 'dfsdfsfsfsdfsss', NULL, 'dfsfsfdsfsfsfsf', 6, '2025-12-29 14:10:06', '2025-12-29 14:10:06');

-- --------------------------------------------------------

--
-- Table structure for table `notifications`
--

CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` enum('maintenance','transfer','alert','info') DEFAULT 'info',
  `is_read` tinyint(1) DEFAULT 0,
  `related_entity_type` varchar(100) DEFAULT NULL,
  `related_entity_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `notifications`
--

INSERT INTO `notifications` (`id`, `user_id`, `title`, `message`, `type`, `is_read`, `related_entity_type`, `related_entity_id`, `created_at`) VALUES
(1, 1, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(2, 2, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(3, 3, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(4, 4, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(5, 5, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(6, 6, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(7, 7, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(8, 8, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(9, 9, 'New maintenance scheduled', 'Maintenance for Epson Projector (PSU-2024-003) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 6, '2025-12-19 06:47:47'),
(16, 1, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(17, 2, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(18, 3, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(19, 4, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(20, 5, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(21, 6, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(22, 7, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(23, 8, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(24, 9, 'New maintenance scheduled', 'Maintenance for Office Desk (PSU-2024-006) is scheduled on 2025-12-19.', 'maintenance', 0, 'maintenance', 7, '2025-12-19 07:23:49'),
(31, 1, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(32, 2, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(33, 3, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(34, 4, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(35, 5, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(36, 6, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(37, 7, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(38, 8, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(39, 9, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Fri Dec 19 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 5, '2025-12-19 09:09:56'),
(40, 8, 'New maintenance scheduled', 'Maintenance for Aircon (PSU-2025-09) is scheduled on 2025-12-29.', 'maintenance', 0, 'maintenance', 8, '2025-12-29 12:35:17'),
(41, 8, 'Maintenance completed', 'Maintenance for Aircon (PSU-2025-09) scheduled on Mon Dec 29 2025 00:00:00 GMT+0800 (Philippine Standard Time) has been completed.', 'maintenance', 0, 'maintenance', 8, '2025-12-29 12:35:51'),
(42, 8, 'New maintenance scheduled', 'Maintenance for HP LaserJet Printer (PSU-2024-002) is scheduled on 2025-12-30.', 'maintenance', 0, 'maintenance', 9, '2025-12-29 14:07:34'),
(43, 8, 'New maintenance scheduled', 'Maintenance for Basketball Equipment Set (PSU-2024-008) is scheduled on 2025-12-31.', 'maintenance', 0, 'maintenance', 10, '2025-12-29 14:10:06');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `full_name` varchar(255) NOT NULL,
  `role` enum('admin','department_head','custodian','viewer') DEFAULT 'viewer',
  `department` varchar(255) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `password`, `full_name`, `role`, `department`, `phone`, `status`, `created_at`, `updated_at`) VALUES
(1, 'admin@psu.edu.ph', '$2a$10$kQrGCqF3eSz8cZL6i3wLiudNJAY9b8JU5LfKg.XmPvBmfYLpQJhei', 'System Administrator', 'admin', 'IT Department', NULL, 'active', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(2, 'dept.head@psu.edu.ph', '$2a$10$kQrGCqF3eSz8cZL6i3wLiudNJAY9b8JU5LfKg.XmPvBmfYLpQJhei', 'Maria Santos', 'department_head', 'Engineering', NULL, 'active', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(3, 'custodian@psu.edu.ph', '$2a$10$kQrGCqF3eSz8cZL6i3wLiudNJAY9b8JU5LfKg.XmPvBmfYLpQJhei', 'Juan Dela Cruz', 'custodian', 'Engineering', NULL, 'active', '2025-12-14 06:09:08', '2025-12-14 06:09:08'),
(4, 'drewmalubag9@gmail.com', '$2a$10$hs9mHmvpWRB5lqN.3QoENOF/lQCAt7/J7DS/6e25DOf3Xd.d6zB6u', 'Andrew Bagalay Malubag', 'viewer', 'Information Technology', '09467176983', 'active', '2025-12-14 06:40:33', '2025-12-14 06:40:33'),
(5, 'admin123@psu.edu.ph', '$2y$10$WWoH52sxgzWlYXxI/9SM6eL/e/QmO9wLv66pA0D7/fkEC9pIF2nHi', 'System Admin PSU', 'admin', 'Engineering', '09876543212', 'active', '2025-12-14 06:50:26', '2025-12-14 06:50:26'),
(6, 'vincebautista11@gmail.com', '$2a$10$bXexTGs2Rsgg2FKnf7QvaO.mlLQZNC1ooBlLmnxqneNlcJ/d6lyy6', 'VInce C Bautista', 'department_head', 'Information Technology', '09467176983', 'active', '2025-12-14 07:03:45', '2025-12-14 07:03:45'),
(7, 'custodian123@psu.edu.ph', '$2a$10$.8w5u79BqCZVXRiB0W9YYOqIhRRkKfDfEl5mfaPsCfRjvCA6cgRu6', 'William Helbert', 'custodian', 'Teacher\'s Education', '09467176983', 'active', '2025-12-14 11:07:28', '2025-12-14 11:07:28'),
(8, '22UR0691@psu.edu.ph', '$2a$10$DW/UIn0rXRUpmUaBCaUsIeW1eju8GMBYs4M3NdSJMliOhnL9.MbYu', 'John Paul Bagalay Malubag', 'custodian', 'Information Technology', '09467176983', 'active', '2025-12-18 13:55:50', '2025-12-18 13:55:50'),
(9, 'kristopherpasaron12@gmail.com', '$2a$10$Cvcm/cLX5tNipKHxV8fEQeRwwRUcTJV56p7U3gpfsUa5j9sTcKUKm', 'kristopher asdasdasda Pasaron', 'custodian', 'Information Technology', '09467176983', 'active', '2025-12-18 14:22:34', '2025-12-18 14:22:34');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user` (`user_id`),
  ADD KEY `idx_entity` (`entity_type`,`entity_id`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Indexes for table `assets`
--
ALTER TABLE `assets`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `asset_code` (`asset_code`),
  ADD KEY `assigned_to` (`assigned_to`),
  ADD KEY `idx_asset_code` (`asset_code`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_department` (`department_id`),
  ADD KEY `idx_category` (`category_id`);

--
-- Indexes for table `asset_categories`
--
ALTER TABLE `asset_categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `asset_transfers`
--
ALTER TABLE `asset_transfers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `from_department_id` (`from_department_id`),
  ADD KEY `to_department_id` (`to_department_id`),
  ADD KEY `from_user_id` (`from_user_id`),
  ADD KEY `to_user_id` (`to_user_id`),
  ADD KEY `approved_by` (`approved_by`),
  ADD KEY `idx_asset` (`asset_id`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_transfer_date` (`transfer_date`);

--
-- Indexes for table `departments`
--
ALTER TABLE `departments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`),
  ADD UNIQUE KEY `code` (`code`),
  ADD KEY `head_user_id` (`head_user_id`),
  ADD KEY `idx_code` (`code`);

--
-- Indexes for table `maintenance_history`
--
ALTER TABLE `maintenance_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `maintenance_schedule_id` (`maintenance_schedule_id`),
  ADD KEY `performed_by` (`performed_by`),
  ADD KEY `idx_asset` (`asset_id`),
  ADD KEY `idx_performed_date` (`performed_date`);

--
-- Indexes for table `maintenance_schedules`
--
ALTER TABLE `maintenance_schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `assigned_to` (`assigned_to`),
  ADD KEY `created_by` (`created_by`),
  ADD KEY `idx_asset` (`asset_id`),
  ADD KEY `idx_scheduled_date` (`scheduled_date`),
  ADD KEY `idx_status` (`status`);

--
-- Indexes for table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user` (`user_id`),
  ADD KEY `idx_is_read` (`is_read`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_email` (`email`),
  ADD KEY `idx_role` (`role`),
  ADD KEY `idx_department` (`department`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `activity_logs`
--
ALTER TABLE `activity_logs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=155;

--
-- AUTO_INCREMENT for table `assets`
--
ALTER TABLE `assets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `asset_categories`
--
ALTER TABLE `asset_categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `asset_transfers`
--
ALTER TABLE `asset_transfers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `departments`
--
ALTER TABLE `departments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `maintenance_history`
--
ALTER TABLE `maintenance_history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `maintenance_schedules`
--
ALTER TABLE `maintenance_schedules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `activity_logs`
--
ALTER TABLE `activity_logs`
  ADD CONSTRAINT `activity_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `assets`
--
ALTER TABLE `assets`
  ADD CONSTRAINT `assets_ibfk_1` FOREIGN KEY (`category_id`) REFERENCES `asset_categories` (`id`),
  ADD CONSTRAINT `assets_ibfk_2` FOREIGN KEY (`department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `assets_ibfk_3` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `asset_transfers`
--
ALTER TABLE `asset_transfers`
  ADD CONSTRAINT `asset_transfers_ibfk_1` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `asset_transfers_ibfk_2` FOREIGN KEY (`from_department_id`) REFERENCES `departments` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `asset_transfers_ibfk_3` FOREIGN KEY (`to_department_id`) REFERENCES `departments` (`id`),
  ADD CONSTRAINT `asset_transfers_ibfk_4` FOREIGN KEY (`from_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `asset_transfers_ibfk_5` FOREIGN KEY (`to_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `asset_transfers_ibfk_6` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `departments`
--
ALTER TABLE `departments`
  ADD CONSTRAINT `departments_ibfk_1` FOREIGN KEY (`head_user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `maintenance_history`
--
ALTER TABLE `maintenance_history`
  ADD CONSTRAINT `maintenance_history_ibfk_1` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `maintenance_history_ibfk_2` FOREIGN KEY (`maintenance_schedule_id`) REFERENCES `maintenance_schedules` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `maintenance_history_ibfk_3` FOREIGN KEY (`performed_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `maintenance_schedules`
--
ALTER TABLE `maintenance_schedules`
  ADD CONSTRAINT `maintenance_schedules_ibfk_1` FOREIGN KEY (`asset_id`) REFERENCES `assets` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `maintenance_schedules_ibfk_2` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `maintenance_schedules_ibfk_3` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Constraints for table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
