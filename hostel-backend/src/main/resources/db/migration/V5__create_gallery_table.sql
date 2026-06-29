CREATE TABLE gallery (
    id BIGSERIAL PRIMARY KEY,
    image_url TEXT NOT NULL,
    caption VARCHAR(200),
    category VARCHAR(50),
    display_order INTEGER DEFAULT 0
);
