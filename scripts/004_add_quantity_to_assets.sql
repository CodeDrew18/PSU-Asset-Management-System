-- Add quantity column to assets table
USE asset_management_system;

ALTER TABLE assets 
ADD COLUMN quantity INT DEFAULT 1 AFTER notes;

-- Update existing assets to have quantity of 1
UPDATE assets SET quantity = 1 WHERE quantity IS NULL;
