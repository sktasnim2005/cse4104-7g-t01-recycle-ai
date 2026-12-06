CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'general_user' CHECK (role IN ('general_user', 'admin')),
    eco_points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE facilities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    contact VARCHAR(50),
    accepted_materials TEXT
);

CREATE TABLE classifications (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    waste_category VARCHAR(50) NOT NULL,
    confidence INT,
    recommendation TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE collection_requests (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    facility_id INT REFERENCES facilities(id) ON DELETE SET NULL,
    waste_type VARCHAR(50) NOT NULL,
    pickup_address TEXT NOT NULL,
    contact_number VARCHAR(20),
    preferred_date DATE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'completed', 'cancelled')),
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- dummy data for facilities
INSERT INTO facilities (name, address, contact, accepted_materials) VALUES 
('Khulna Green Recyclers', '12 Station Road, Khulna', '+880 1711-111111', 'Plastic, Paper, Glass'),
('EcoCycle BD', '45 Sonadanga, Khulna', '+880 1711-222222', 'Metal, E-Waste'),
('Nature Waste Co.', '78 Khalishpur, Khulna', '+880 1711-333333', 'Organic, Paper');