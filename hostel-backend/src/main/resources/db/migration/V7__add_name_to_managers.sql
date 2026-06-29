ALTER TABLE managers ADD COLUMN name VARCHAR(100);

-- Update existing manager with default name
UPDATE managers SET name = 'Administrator' WHERE username = 'admin';

-- Make name not null after populating
ALTER TABLE managers ALTER COLUMN name SET NOT NULL;
