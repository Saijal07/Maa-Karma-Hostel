CREATE TABLE mess_menu_items (
    id BIGSERIAL PRIMARY KEY,
    day_of_week VARCHAR(10) NOT NULL,
    meal_type VARCHAR(15) NOT NULL,
    items TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mess_pricing (
    id BIGSERIAL PRIMARY KEY,
    plan_name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE
);