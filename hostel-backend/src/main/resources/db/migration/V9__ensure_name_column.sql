-- Add name column if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'managers' AND column_name = 'name') THEN
        ALTER TABLE managers ADD COLUMN name VARCHAR(100) NOT NULL DEFAULT 'Manager';
    END IF;
END $$;
