-- Check if quantity column exists, and add it if it doesn't
USE asset_management_system;

-- Check if column exists by trying to select it
-- If it doesn't exist, this will add it
SET @col_exists = (
  SELECT COUNT(*) 
  FROM INFORMATION_SCHEMA.COLUMNS 
  WHERE TABLE_SCHEMA = 'asset_management_system' 
    AND TABLE_NAME = 'assets' 
    AND COLUMN_NAME = 'quantity'
);

SET @sql = IF(@col_exists = 0,
  'ALTER TABLE assets ADD COLUMN quantity INT DEFAULT 1 AFTER notes',
  'SELECT "Quantity column already exists" AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Update existing assets to have quantity of 1 if column was just added
UPDATE assets SET quantity = 1 WHERE quantity IS NULL;
