-- Category "Laptops" (will be created only if it does not exist)
-- V1__init_tables.sql
-- Basic tables so V2 can insert data

CREATE TABLE IF NOT EXISTS categories (
                                          id   BIGSERIAL PRIMARY KEY,
                                          name VARCHAR(255) NOT NULL
    );

CREATE TABLE IF NOT EXISTS suppliers (
                                         id           BIGSERIAL PRIMARY KEY,
                                         name         VARCHAR(255) NOT NULL,
    contact_info VARCHAR(255) NOT NULL,
    address      VARCHAR(255)
    );

CREATE TABLE IF NOT EXISTS users (
                                     id           BIGSERIAL PRIMARY KEY,
                                     name         VARCHAR(255),
    email        VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(50),
    password     VARCHAR(255) NOT NULL,
    role         VARCHAR(50)  NOT NULL,
    created_at   TIMESTAMP DEFAULT NOW()
    );

CREATE TABLE IF NOT EXISTS products (
                                        id             BIGSERIAL PRIMARY KEY,
                                        name           VARCHAR(255) NOT NULL,
    sku            VARCHAR(255) NOT NULL UNIQUE,
    price          NUMERIC(19,2) NOT NULL,
    stock_quantity INTEGER      NOT NULL,
    description    TEXT,
    expiry_date    TIMESTAMP,
    image_url      VARCHAR(255),
    created_at     TIMESTAMP DEFAULT NOW(),
    category_id    BIGINT,
    supplier_id    BIGINT,
    CONSTRAINT fk_product_category
    FOREIGN KEY (category_id) REFERENCES categories (id),
    CONSTRAINT fk_product_supplier
    FOREIGN KEY (supplier_id) REFERENCES suppliers (id)
    );
INSERT INTO categories (name)
SELECT 'Laptops'
    WHERE NOT EXISTS (
    SELECT 1 FROM categories WHERE name = 'Laptops'
);

-- Supplier Asus (will be created only if it does not exist)
INSERT INTO suppliers (name, contact_info, address)
SELECT
    'Asus',
    'support@asus.com, +7 000 000-00-00',
    'Taipei, Taiwan'
    WHERE NOT EXISTS (
    SELECT 1 FROM suppliers WHERE name = 'Asus'
);

-- Product Asus Rog Strix Scar 18 (if such SKU does not exist yet)
INSERT INTO products (
    name,
    sku,
    price,
    stock_quantity,
    description,
    expiry_date,
    image_url,
    created_at,
    category_id,
    supplier_id
)
SELECT
    'Laptop Asus Rog Strix Scar 18 / G835LX-SA015 (90NR0LF1-M000M0)',
    '90NR0LF1-M000M0',
    2759990.00,
    5,
    'High-performance laptop for demanding workloads and gaming.
Display: 18", 2560x1600, IPS, 240 Hz, anti-glare.
CPU: Intel Core Ultra 9 275HX (24 cores / 24 threads, 2.7–5.4 GHz, 36 MB cache).
GPU: NVIDIA GeForce RTX 5090, 24 GB dedicated VRAM.
RAM: 64 GB DDR5, 5600 MHz.
Storage: 2 TB SSD M.2.
Networking: Wi-Fi 802.11be, Bluetooth 5.4, LAN up to 2.5 Gbit/s.
Ports: 3x USB 3.2 Gen 2 Type-A, 2x Thunderbolt 5 Type-C, HDMI, 3.5 mm audio jack.
Backlit keyboard, 90 Wh battery, weight 3.48 kg, black color. OS: DOS.',
    NULL,
    'https://example.com/asus-rog-strix-scar-18.jpg',
    NOW(),
    (SELECT id FROM categories WHERE name = 'Laptops' ORDER BY id LIMIT 1),
    (SELECT id FROM suppliers WHERE name = 'Asus' ORDER BY id LIMIT 1)
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE sku = '90NR0LF1-M000M0'
    );
-- Admin user "Dan" (will be created only if this email does not exist)
INSERT INTO users (name, email, password, phone_number, role, created_at)
SELECT
    'Dan',
    'danasssetov@gmail.com',
    '$2a$10$Slniu06YW.aAMvC8SetUGuUoMyL2QrVoqFwVw2hQaXbynGoj57Vky',  -- bcrypt(1234)
    '87082250030',
    'ADMIN',
    NOW()
    WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE email = 'danasssetov@gmail.com'
);

-- Ali (MANAGER)
INSERT INTO users (name, email, password, phone_number, role, created_at)
SELECT
    'Ali',
    'akmanali@gmail.com',
    '$2a$10$3vnYLS6O6du/oUwMlMrCke.VVm3YlKSJdjRDQinC7hbmXzwtH7S7i',  -- bcrypt(1111)
    '77078366699',
    'MANAGER',
    NOW()
    WHERE NOT EXISTS (
    SELECT 1 FROM users WHERE email = 'akmanali@gmail.com'
);

