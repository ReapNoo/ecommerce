-- Create and use the database
CREATE DATABASE lyft_gym;
USE lyft_gym;

-- Create the members table
CREATE TABLE members (
    member_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE
);

-- Create the products table
CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category ENUM('supplement', 'clothing') NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

-- Create the orders table (The bridge between members and products)
CREATE TABLE orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    member_id VARCHAR(50),
    product_id INT,
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (member_id) REFERENCES members(member_id),
    FOREIGN KEY (product_id) REFERENCES products(product_id)
);

-- Insert the initial products from the design
INSERT INTO products (name, category, price) VALUES 
('Protein', 'supplement', 49.99),
('Creatine', 'supplement', 29.99),
('Pre Workout', 'supplement', 39.99),
('Shirts', 'clothing', 25.00),
('Shorts', 'clothing', 35.00),
('Briefs', 'clothing', 15.00);