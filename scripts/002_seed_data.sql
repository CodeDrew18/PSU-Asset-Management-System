-- Seed data for Asset Management System
USE asset_management_system;

-- Insert default admin user (password: admin123)
-- Password hash for 'admin123'
INSERT INTO users (email, password, full_name, role, department, status) VALUES
('admin@psu.edu.ph', '$2a$10$kQrGCqF3eSz8cZL6i3wLiudNJAY9b8JU5LfKg.XmPvBmfYLpQJhei', 'System Administrator', 'admin', 'IT Department', 'active'),
('dept.head@psu.edu.ph', '$2a$10$kQrGCqF3eSz8cZL6i3wLiudNJAY9b8JU5LfKg.XmPvBmfYLpQJhei', 'Maria Santos', 'department_head', 'Engineering', 'active'),
('custodian@psu.edu.ph', '$2a$10$kQrGCqF3eSz8cZL6i3wLiudNJAY9b8JU5LfKg.XmPvBmfYLpQJhei', 'Juan Dela Cruz', 'custodian', 'Engineering', 'active');

-- Insert departments
INSERT INTO departments (name, code, head_user_id, building, contact_email, contact_phone) VALUES
('College of Engineering', 'COE', 2, 'Engineering Building', 'engineering@psu.edu.ph', '075-555-0001'),
('College of Information Technology', 'CIT', NULL, 'IT Building', 'cit@psu.edu.ph', '075-555-0002'),
('College of Business Administration', 'CBA', NULL, 'Business Building', 'cba@psu.edu.ph', '075-555-0003'),
('College of Education', 'COED', NULL, 'Education Building', 'coed@psu.edu.ph', '075-555-0004'),
('Administrative Office', 'ADMIN', NULL, 'Main Building', 'admin@psu.edu.ph', '075-555-0005'),
('Library Services', 'LIB', NULL, 'Library Building', 'library@psu.edu.ph', '075-555-0006');

-- Insert asset categories
INSERT INTO asset_categories (name, description) VALUES
('Computer Equipment', 'Desktop computers, laptops, and related peripherals'),
('Laboratory Equipment', 'Scientific and technical laboratory equipment'),
('Furniture', 'Office and classroom furniture'),
('Audio-Visual Equipment', 'Projectors, screens, speakers, and AV systems'),
('Networking Equipment', 'Routers, switches, access points, and network infrastructure'),
('Vehicles', 'University-owned vehicles and transportation equipment'),
('Building Equipment', 'HVAC, generators, and building maintenance equipment'),
('Sports Equipment', 'Athletic and sports-related equipment'),
('Medical Equipment', 'Health center and clinic equipment'),
('Office Equipment', 'Printers, scanners, copiers, and office machines');

-- Insert sample assets
INSERT INTO assets (asset_code, name, description, category_id, department_id, purchase_date, purchase_cost, supplier, location, status, condition_rating, serial_number, model, brand) VALUES
('PSU-2024-001', 'Dell Desktop Computer', 'Intel Core i7, 16GB RAM, 512GB SSD', 1, 2, '2024-01-15', 45000.00, 'Dell Philippines', 'Computer Lab 1', 'in_use', 'excellent', 'DL123456', 'Optiplex 7090', 'Dell'),
('PSU-2024-002', 'HP LaserJet Printer', 'Monochrome laser printer', 10, 1, '2024-02-20', 18000.00, 'HP Store', 'Admin Office', 'available', 'good', 'HP789012', 'LaserJet Pro M404dn', 'HP'),
('PSU-2024-003', 'Epson Projector', '4K resolution projector', 4, 1, '2024-03-10', 35000.00, 'Epson Center', 'Room 301', 'in_use', 'excellent', 'EP345678', 'EB-2250U', 'Epson'),
('PSU-2024-004', 'Laboratory Microscope', 'Digital microscope with camera', 2, 1, '2024-01-25', 75000.00, 'Science Equipment Co.', 'Biology Lab', 'available', 'excellent', 'MIC901234', 'BX53', 'Olympus'),
('PSU-2024-005', 'Cisco Network Switch', '24-port gigabit switch', 5, 2, '2024-02-15', 28000.00, 'Cisco Distributor', 'Server Room', 'in_use', 'excellent', 'CS567890', 'Catalyst 2960', 'Cisco'),
('PSU-2024-006', 'Office Desk', 'Executive office desk with drawers', 3, 5, '2023-11-20', 12000.00, 'Office Furniture Plus', 'Admin Office 2', 'available', 'good', 'OD112233', 'Executive Desk', 'Standard'),
('PSU-2024-007', 'Air Conditioning Unit', '2.5HP split type aircon', 7, 1, '2024-01-05', 32000.00, 'Carrier Philippines', 'Faculty Room', 'in_use', 'good', 'AC445566', 'Split Type 2.5HP', 'Carrier'),
('PSU-2024-008', 'Basketball Equipment Set', 'Complete basketball training set', 8, 4, '2024-03-01', 15000.00, 'Sports Central', 'Gym Storage', 'available', 'good', 'BB778899', 'Training Set Pro', 'Spalding');

-- Insert sample maintenance schedules
INSERT INTO maintenance_schedules (asset_id, maintenance_type, scheduled_date, assigned_to, priority, status, description, created_by) VALUES
(1, 'preventive', '2024-12-20', 3, 'medium', 'scheduled', 'Regular system cleaning and software updates', 1),
(3, 'preventive', '2024-12-25', 3, 'medium', 'scheduled', 'Lamp and filter inspection', 1),
(5, 'inspection', '2025-01-10', 3, 'low', 'scheduled', 'Network equipment health check', 1),
(7, 'preventive', '2024-12-30', 3, 'high', 'scheduled', 'Filter cleaning and refrigerant check', 1);

-- Insert sample maintenance history
INSERT INTO maintenance_history (asset_id, maintenance_type, performed_date, performed_by, description, cost, downtime_hours, next_maintenance_date) VALUES
(1, 'preventive', '2024-06-15', 3, 'System cleaning, thermal paste replacement, software updates', 500.00, 2, '2024-12-15'),
(2, 'corrective', '2024-08-10', 3, 'Replaced toner cartridge and performed print head cleaning', 2500.00, 1, '2025-02-10'),
(3, 'preventive', '2024-09-20', 3, 'Replaced projector lamp, cleaned air filters', 8000.00, 3, '2025-03-20');
