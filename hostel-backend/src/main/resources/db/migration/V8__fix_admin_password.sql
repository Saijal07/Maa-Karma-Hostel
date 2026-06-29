-- Update admin password with correct BCrypt hash for "admin123"
UPDATE managers 
SET password_hash = '$2a$10$slYQmyNdGzin7olVN3p5be4DlH.PKZbv5H8KnzzVgXXbVxzy76uDm'
WHERE username = 'admin';
