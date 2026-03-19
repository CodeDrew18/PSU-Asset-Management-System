-- Add sample notifications for testing
USE asset_management_system;

-- Add notifications for upcoming maintenance
INSERT INTO notifications (user_id, title, message, type, related_entity_type, related_entity_id)
SELECT 
  u.id,
  CONCAT('Maintenance Due: ', a.name),
  CONCAT('Scheduled maintenance for ', a.name, ' is due on ', DATE_FORMAT(ms.scheduled_date, '%M %d, %Y')),
  'maintenance',
  'maintenance',
  ms.id
FROM maintenance_schedules ms
JOIN assets a ON ms.asset_id = a.id
JOIN users u ON u.role IN ('admin', 'custodian', 'department_head')
WHERE ms.status = 'scheduled'
  AND ms.scheduled_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
LIMIT 10;

-- Add some general notifications
INSERT INTO notifications (user_id, title, message, type)
SELECT id, 'Welcome to Asset Management System', 'You now have access to the PSU Asset Management System', 'info'
FROM users
WHERE id NOT IN (SELECT DISTINCT user_id FROM notifications)
LIMIT 5;
