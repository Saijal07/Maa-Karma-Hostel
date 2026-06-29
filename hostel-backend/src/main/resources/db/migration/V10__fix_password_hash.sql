-- Update admin password with correct BCrypt hash for "admin123"
UPDATE managers 
SET password_hash = '$2b$12$c1I6aKzwvmfVZpqrJ5OMQu0g8V8.kqHCJHo.Y0lfXVUhHfqHZIIcm'
WHERE username = 'admin';
