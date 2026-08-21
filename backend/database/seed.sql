USE ecom_db;

-- Reset existing seed data safely
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE reviews;
TRUNCATE TABLE order_items;
TRUNCATE TABLE orders;
TRUNCATE TABLE cart;
TRUNCATE TABLE wishlist;
TRUNCATE TABLE addresses;
TRUNCATE TABLE products;
TRUNCATE TABLE categories;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Seed Categories (15 Categories)
INSERT INTO categories (id, name, slug, icon_name, image) VALUES
(1, 'Electronics', 'electronics', 'Cpu', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500'),
(2, 'Mobiles', 'mobiles', 'Smartphone', 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'),
(3, 'Laptops', 'laptops', 'Laptop', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'),
(4, 'Fashion', 'fashion', 'Shirt', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=500'),
(5, 'Home Appliances', 'home-appliances', 'Tv', 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500'),
(6, 'Furniture', 'furniture', 'Armchair', 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500'),
(7, 'Books', 'books', 'BookOpen', 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500'),
(8, 'Beauty', 'beauty', 'Sparkles', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500'),
(9, 'Sports', 'sports', 'Activity', 'https://images.unsplash.com/photo-1517649763962-0c623266010b?w=500'),
(10, 'Gaming', 'gaming', 'Gamepad2', 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500'),
(11, 'Groceries', 'groceries', 'ShoppingBag', 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500'),
(12, 'Toys', 'toys', 'Smile', 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500'),
(13, 'Automotive', 'automotive', 'Car', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500'),
(14, 'Jewellery', 'jewellery', 'Gem', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500'),
(15, 'Pet Supplies', 'pet-supplies', 'Dog', 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500');

-- 2. Seed Users
INSERT INTO users (id, name, email, password, phone, role) VALUES
(1, 'John Doe', 'john@example.com', '$2a$10$w4O3O34xQfJt1d3qX5V7.u9N0V9N0V9N0V9N0V9N0V9N0V9N0V9N0', '+91 9876543210', 'customer'),
(2, 'Jane Smith', 'jane@example.com', '$2a$10$w4O3O34xQfJt1d3qX5V7.u9N0V9N0V9N0V9N0V9N0V9N0V9N0V9N0', '+91 9123456789', 'customer');

-- 3. Seed Sample Addresses
INSERT INTO addresses (id, user_id, full_name, phone, street_address, city, state, zip_code, is_default) VALUES
(1, 1, 'John Doe', '+91 9876543210', 'Flat 402, Sunshine Heights, MG Road', 'Mumbai', 'Maharashtra', '400001', TRUE),
(2, 1, 'John Doe Work', '+91 9876543210', 'Tech Park Tower B, 5th Floor, BKC', 'Mumbai', 'Maharashtra', '400051', FALSE);

-- 4. Seed Products (5-6 Items Per Category)
INSERT INTO products (
  id, category_id, name, slug, brand, description, price, original_price, discount, rating, review_count, stock, is_featured, is_flash_sale, is_deal_of_day, images, specifications, tags
) VALUES

-- ==========================================
-- CATEGORY 1: ELECTRONICS (IDs: 1 - 6)
-- ==========================================
(1, 1, 'AcousticX Wireless Noise Cancelling Headphones', 'acousticx-wireless-headphones', 'AcousticX', 'Industry-leading noise cancellation with spatial sound stage, soft memory foam earcups, and 40-hour playtime.', 14999.00, 19999.00, 25, 4.6, 310, 80, TRUE, TRUE, FALSE, '["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800"]', '{"Battery": "40 Hours", "Connectivity": "Bluetooth 5.3", "Noise Cancelling": "Active ANC"}', '["audio", "headphones", "anc"]'),
(2, 1, 'ChronoFit Active Smartwatch', 'chronofit-active-smartwatch', 'Chrono', 'Vibrant AMOLED smartwatch featuring continuous SpO2 monitor, GPS, 100+ workout modes, and sleek metallic casing.', 4999.00, 7999.00, 37, 4.4, 215, 200, FALSE, FALSE, TRUE, '["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800", "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800"]', '{"Display": "1.43 Inch AMOLED", "Water Resistance": "5ATM", "Battery": "12 Days"}', '["smartwatch", "fitness"]'),
(3, 1, 'SonicBoom Portable Bluetooth Speaker', 'sonicboom-portable-speaker', 'Sonic', 'IPX7 waterproof rugged portable speaker with 360-degree sound distribution and punchy bass.', 2999.00, 4499.00, 33, 4.5, 120, 150, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800"]', '{"Power": "20W RMS", "Battery": "15 Hours", "Waterproof": "IPX7"}', '["speaker", "bluetooth"]'),
(4, 1, 'VisionPro 4K Ultra HD Action Camera', 'visionpro-4k-action-camera', 'VisionPro', 'Compact waterproof 4K 60fps action camera with dual color screens and 6-axis gyro stabilization.', 8999.00, 11999.00, 25, 4.3, 85, 45, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800"]', '{"Video": "4K 60fps", "Screen": "Dual Color Screens"}', '["camera", "action camera"]'),
(5, 1, 'SoundBuds True Wireless Earbuds', 'soundbuds-tws-earbuds', 'SoundBuds', 'Ultra-lightweight TWS earbuds with low latency gaming mode and ENC quad mic setup.', 1999.00, 3999.00, 50, 4.2, 540, 300, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800"]', '{"Playtime": "30 Hours Total", "Mic": "Quad Mic ENC"}', '["earbuds", "tws"]'),
(6, 1, 'PowerMax 20000mAh Fast Charging Power Bank', 'powermax-20000mah-powerbank', 'PowerMax', '22.5W ultra-fast charging power bank with triple output ports and LED percentage display.', 1499.00, 2499.00, 40, 4.6, 410, 180, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1609592424009-59868e82d8c3?w=800"]', '{"Capacity": "20000mAh", "Output": "22.5W Fast Charge"}', '["powerbank", "accessories"]'),

-- ==========================================
-- CATEGORY 2: MOBILES (IDs: 7 - 12)
-- ==========================================
(7, 2, 'AeroPhone Pro 15 Ultra 256GB', 'aerophone-pro-15-ultra', 'Aero', 'Next-generation flagship smartphone featuring a 6.7-inch OLED 120Hz display, titanium finish, and triple-lens 108MP camera.', 79999.00, 89999.00, 11, 4.8, 142, 45, TRUE, TRUE, TRUE, '["https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800", "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800"]', '{"RAM": "12GB", "Storage": "256GB", "Processor": "Snapdragon 8 Gen 3"}', '["mobile", "5g", "flagship"]'),
(8, 2, 'PixelCraft One 5G 128GB', 'pixelcraft-one-5g', 'PixelCraft', 'Sleek budget performance smartphone with clean AI software, night mode camera, and all-day battery life.', 24999.00, 29999.00, 17, 4.5, 89, 120, FALSE, FALSE, TRUE, '["https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800"]', '{"RAM": "8GB", "Storage": "128GB", "Processor": "Dimensity 8200"}', '["mobile", "budget 5g"]'),
(9, 2, 'Vortex Nova Lite 64GB', 'vortex-nova-lite', 'Vortex', 'Sleek entry-level smartphone featuring 6.5-inch HD+ screen and 5000mAh long battery.', 9999.00, 12999.00, 23, 4.2, 54, 300, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=800"]', '{"RAM": "4GB", "Storage": "64GB", "Battery": "5000 mAh"}', '["mobile", "budget"]'),
(10, 2, 'Titan Edge Flip 5G', 'titan-edge-flip-5g', 'Titan', 'Futuristic foldable smartphone with dual AMOLED screens and ultra-compact pocket design.', 84999.00, 99999.00, 15, 4.7, 38, 20, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800"]', '{"RAM": "12GB", "Storage": "512GB", "Design": "Foldable AMOLED"}', '["mobile", "foldable"]'),
(11, 2, 'AeroPhone Mini SE 128GB', 'aerophone-mini-se', 'Aero', 'Compact 5.4-inch OLED smartphone packing flagship performance into an easy one-handed form factor.', 39999.00, 45999.00, 13, 4.6, 112, 60, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800"]', '{"RAM": "6GB", "Storage": "128GB", "Screen Size": "5.4 Inches"}', '["mobile", "compact"]'),
(12, 2, 'GamerZ Phone Max 512GB', 'gamerz-phone-max', 'GamerZ', 'Dedicated gaming smartphone with physical shoulder triggers, RGB back, and 165Hz AMOLED display.', 59999.00, 69999.00, 14, 4.9, 76, 25, TRUE, TRUE, FALSE, '["https://images.unsplash.com/photo-1533228876829-65c94e7b5025?w=800"]', '{"RAM": "16GB", "Storage": "512GB", "Screen": "165Hz AMOLED"}', '["mobile", "gaming"]'),

-- ==========================================
-- CATEGORY 3: LAPTOPS (IDs: 13 - 18)
-- ==========================================
(13, 3, 'ZenBook X14 Creator Edition', 'zenbook-x14-creator', 'ZenBook', 'Ultra-slim aluminum creator laptop with 14th Gen Intel i7 processor and 3K OLED screen.', 104999.00, 119999.00, 12, 4.9, 56, 25, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"]', '{"RAM": "16GB", "Storage": "1TB SSD", "Processor": "Intel i7-14700H"}', '["laptop", "oled"]'),
(14, 3, 'Pulse Gaming Laptop 16', 'pulse-gaming-laptop-16', 'Pulse', 'High FPS gaming laptop with AMD Ryzen 9, RTX 4070, and 240Hz Quad HD display.', 134999.00, 149999.00, 10, 4.7, 78, 15, TRUE, TRUE, FALSE, '["https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"]', '{"RAM": "32GB", "Storage": "1TB SSD", "GPU": "RTX 4070 8GB"}', '["laptop", "gaming"]'),
(15, 3, 'AirBook Slim 13', 'airbook-slim-13', 'AirBook', 'Ultra-portable fanless silent laptop with all-day 18-hour battery life.', 64999.00, 72999.00, 10, 4.6, 92, 50, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"]', '{"RAM": "8GB", "Storage": "512GB SSD", "Weight": "1.1kg"}', '["laptop", "thin"]'),
(16, 3, 'WorkMate Pro 15 Business Notebook', 'workmate-pro-15', 'WorkMate', 'Durable business laptop featuring biometric fingerprint reader, back-lit keyboard, and spill-resistant design.', 48999.00, 56999.00, 14, 4.4, 130, 80, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800"]', '{"RAM": "16GB", "Storage": "512GB SSD", "OS": "Windows 11 Pro"}', '["laptop", "business"]'),
(17, 3, 'FlexPad 2-in-1 Convertible Touch', 'flexpad-2in1-touch', 'FlexPad', '360-degree convertible touchscreen laptop bundled with active stylus pen.', 54999.00, 62999.00, 12, 4.5, 65, 40, FALSE, FALSE, TRUE, '["https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800"]', '{"Screen": "14 Inch Touch Screen", "RAM": "16GB"}', '["laptop", "touchscreen"]'),
(18, 3, 'StudioBook 17 Workstation', 'studiobook-17-workstation', 'StudioBook', 'Heavy-duty 17-inch workstation laptop for 3D rendering and 4K video editing.', 189999.00, 209999.00, 9, 5.0, 22, 10, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800"]', '{"RAM": "64GB", "Storage": "2TB SSD", "GPU": "RTX 4090 16GB"}', '["laptop", "workstation"]'),

-- ==========================================
-- CATEGORY 4: FASHION (IDs: 19 - 24)
-- ==========================================
(19, 4, 'UrbanCraft Slim Fit Denim Jacket', 'urbancraft-slim-fit-denim-jacket', 'UrbanCraft', 'Classic indigo washed denim jacket tailored with premium cotton blend.', 2499.00, 3999.00, 37, 4.3, 64, 90, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800"]', '{"Material": "100% Cotton Denim", "Fit": "Slim Fit"}', '["fashion", "jacket"]'),
(20, 4, 'Aura Minimalist Leather Sneakers', 'aura-minimalist-leather-sneakers', 'Aura', 'Handcrafted genuine leather sneakers with cushioned insoles and clean white aesthetic.', 3499.00, 4999.00, 30, 4.7, 112, 60, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"]', '{"Material": "Genuine Leather", "Sole": "Rubber"}', '["fashion", "shoes"]'),
(21, 4, 'Elegance Classic Leather Wrist Watch', 'elegance-classic-wrist-watch', 'Elegance', 'Minimalist analog watch with genuine leather strap and scratch-resistant sapphire glass.', 1999.00, 2999.00, 33, 4.4, 45, 110, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800"]', '{"Strap": "Genuine Leather", "Glass": "Sapphire"}', '["fashion", "watch"]'),
(22, 4, 'Vogue Collection Floral Summer Dress', 'vogue-floral-summer-dress', 'Vogue', 'Breathable chiffon floral printed dress ideal for sunny outdoor occasions.', 1799.00, 2599.00, 30, 4.6, 88, 75, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800"]', '{"Fabric": "Chiffon Blend", "Length": "Midi"}', '["fashion", "womenswear"]'),
(23, 4, 'StreetStyle Oversized Cotton Hoodie', 'streetstyle-oversized-hoodie', 'StreetStyle', 'Cozy fleece-lined heavy cotton hoodie with drawstring hood and kangaroo pocket.', 1499.00, 2299.00, 34, 4.5, 180, 140, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800"]', '{"Fabric": "80% Cotton / 20% Polyester"}', '["fashion", "hoodie"]'),
(24, 4, 'LuxeCraft Italian Leather Belt', 'luxecraft-italian-leather-belt', 'LuxeCraft', 'Reversible genuine Italian leather belt with brushed stainless steel buckle.', 999.00, 1499.00, 33, 4.7, 95, 200, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=800"]', '{"Material": "Italian Full Grain Leather"}', '["fashion", "accessories"]'),

-- ==========================================
-- CATEGORY 5: HOME APPLIANCES (IDs: 25 - 30)
-- ==========================================
(25, 5, 'PureAir HEPA Smart Air Purifier', 'pureair-hepa-smart-purifier', 'PureAir', 'Filters 99.97% of dust and smoke with real-time digital air quality screen.', 8999.00, 12999.00, 30, 4.6, 95, 40, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800"]', '{"Filter Type": "True HEPA H13", "Coverage": "450 sq ft"}', '["appliance", "air purifier"]'),
(26, 5, 'ChefMaster Digital Convection Microwave', 'chefmaster-convection-microwave', 'ChefMaster', '28L convection microwave oven with auto-cook preset menus and child lock.', 11499.00, 14999.00, 23, 4.5, 67, 30, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=800"]', '{"Capacity": "28 Liters", "Power": "900W"}', '["appliance", "microwave"]'),
(27, 5, 'FreezeMax Double Door Refrigerator 320L', 'freezemax-320l-refrigerator', 'FreezeMax', '320L inverter frost-free double door refrigerator with smart cooling zones.', 32999.00, 39999.00, 17, 4.8, 140, 20, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800"]', '{"Capacity": "320L", "Energy Rating": "5 Star"}', '["appliance", "refrigerator"]'),
(28, 5, 'RoboClean Smart Robot Vacuum Cleaner', 'roboclean-smart-robot-vacuum', 'RoboClean', 'Automated robot vacuum with LiDAR laser mapping, wet mopping, and app control.', 19999.00, 25999.00, 23, 4.7, 82, 35, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800"]', '{"Navigation": "LiDAR Laser", "Suction": "4000Pa"}', '["appliance", "vacuum"]'),
(29, 5, 'EcoWash Fully Automatic Washing Machine', 'ecowash-washing-machine', 'EcoWash', '8kg front load washing machine with steam wash and digital inverter motor.', 26999.00, 31999.00, 15, 4.6, 105, 25, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800"]', '{"Capacity": "8kg", "Type": "Front Load"}', '["appliance", "washing machine"]'),
(30, 5, 'BaristaTouch Espresso Coffee Machine', 'baristatouch-espresso-machine', 'BaristaTouch', '15-bar Italian pump espresso machine with steam milk frother wand.', 9999.00, 13999.00, 28, 4.8, 150, 40, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1517668808822-9a00e5720875?w=800"]', '{"Pump Pressure": "15 Bar", "Capacity": "1.5L"}', '["appliance", "coffee"]'),

-- ==========================================
-- CATEGORY 6: FURNITURE (IDs: 31 - 36)
-- ==========================================
(31, 6, 'Nordic Accent Wooden Armchair', 'nordic-accent-wooden-armchair', 'Nordic', 'Modern Scandinavian accent armchair made from solid oak wood and linen upholstery.', 12499.00, 16999.00, 26, 4.8, 38, 25, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800"]', '{"Frame": "Solid Oak", "Upholstery": "Linen Blend"}', '["furniture", "chair"]'),
(32, 6, 'Craftsman Minimalist Study Desk', 'craftsman-minimalist-study-desk', 'Craftsman', 'Ergonomic wooden study desk with built-in drawer cable management.', 7999.00, 10999.00, 27, 4.5, 82, 45, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800"]', '{"Material": "Engineered Wood", "Dimensions": "120x60 cm"}', '["furniture", "desk"]'),
(33, 6, 'Plush Velvet 3-Seater Sofa', 'plush-velvet-3seater-sofa', 'Plush', 'Luxurious velvet sofa with high-density foam cushions and sturdy gold metal legs.', 28999.00, 35999.00, 19, 4.7, 51, 15, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=800"]', '{"Seating": "3-Seater", "Fabric": "Velvet"}', '["furniture", "sofa"]'),
(34, 6, 'ErgoFlex Ergonomic Mesh Office Chair', 'ergoflex-office-chair', 'ErgoFlex', 'Breathable mesh chair with adjustable lumbar support, 3D armrests, and recline lock.', 8999.00, 12999.00, 30, 4.6, 210, 60, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?w=800"]', '{"Support": "Adjustable Lumbar", "Base": "Heavy Duty Nylon"}', '["furniture", "office chair"]'),
(35, 6, 'Solid Teak Wood Dining Table 6-Seater', 'solid-teak-dining-table', 'TimberCraft', 'Handcrafted solid teak wood dining table with water-resistant matte varnish.', 22999.00, 28999.00, 20, 4.8, 30, 12, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?w=800"]', '{"Material": "Teak Wood", "Capacity": "6-Seater"}', '["furniture", "dining"]'),
(36, 6, 'King Size Storage Bed with Cushioned Headboard', 'kingsize-storage-bed', 'SleepComfort', 'Sturdy king-size bed featuring hydraulic under-bed storage space.', 27999.00, 34999.00, 20, 4.7, 44, 18, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"]', '{"Size": "King Size", "Storage": "Hydraulic Lift"}', '["furniture", "bed"]'),

-- ==========================================
-- CATEGORY 7: BOOKS (IDs: 37 - 42)
-- ==========================================
(37, 7, 'Atomic Habits by James Clear', 'atomic-habits-james-clear', 'Penguin', 'An easy and proven way to build good habits and break bad ones.', 499.00, 799.00, 37, 4.9, 1200, 500, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800"]', '{"Format": "Hardcover", "Language": "English"}', '["books", "self-help"]'),
(38, 7, 'The Psychology of Money', 'psychology-of-money-housel', 'Harriman', 'Timeless lessons on wealth, greed, and happiness by Morgan Housel.', 349.00, 499.00, 30, 4.8, 850, 400, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800"]', '{"Pages": "252", "Format": "Paperback"}', '["books", "finance"]'),
(39, 7, 'Deep Work by Cal Newport', 'deep-work-cal-newport', 'Grand Central', 'Rules for focused success in a distracted world.', 399.00, 599.00, 33, 4.7, 620, 300, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800"]', '{"Genre": "Productivity"}', '["books", "productivity"]'),
(40, 7, 'Sapiens: A Brief History of Humankind', 'sapiens-harari-book', 'Vintage', 'Yuval Noah Hararis groundbreaking exploration of human evolution and history.', 549.00, 899.00, 38, 4.9, 980, 250, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800"]', '{"Author": "Yuval Noah Harari"}', '["books", "history"]'),
(41, 7, 'Thinking, Fast and Slow', 'thinking-fast-and-slow', 'Farrar', 'Nobel laureate Daniel Kahneman takes us on a groundbreaking tour of the mind.', 449.00, 699.00, 35, 4.6, 510, 200, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800"]', '{"Author": "Daniel Kahneman"}', '["books", "psychology"]'),
(42, 7, 'The Subtle Art of Not Giving a F*ck', 'subtle-art-mark-manson', 'Harper', 'A counterintuitive approach to living a good life by Mark Manson.', 329.00, 499.00, 34, 4.5, 740, 350, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800"]', '{"Author": "Mark Manson"}', '["books", "self-help"]'),

-- ==========================================
-- CATEGORY 8: BEAUTY (IDs: 43 - 48)
-- ==========================================
(43, 8, 'HydraGlow Vitamin C Serum 30ml', 'hydraglow-vitamin-c-serum', 'HydraGlow', 'Radiance boosting face serum with pure Vitamin C and Hyaluronic Acid.', 699.00, 999.00, 30, 4.6, 210, 180, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800"]', '{"Volume": "30ml", "Key Ingredient": "Vitamin C"}', '["beauty", "skincare"]'),
(44, 8, 'Velvet Matte Longstay Lipstick Set', 'velvet-matte-lipstick-set', 'Velvet', 'Pack of 4 intense color payoff matte lipsticks with non-drying formula.', 899.00, 1499.00, 40, 4.5, 145, 120, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800"]', '{"Finish": "Matte", "Pack": "4 Shades"}', '["beauty", "makeup"]'),
(45, 8, 'Botanical Organic Day Cream', 'botanical-organic-day-cream', 'Botanical', 'Nourishing organic moisturizer infused with aloe vera and jojoba oil.', 549.00, 799.00, 31, 4.4, 98, 150, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800"]', '{"Skin Type": "All Skin Types"}', '["beauty", "moisturizer"]'),
(46, 8, 'LuxeRose Eau De Parfum 100ml', 'luxerose-eau-de-parfum', 'LuxeRose', 'Long-lasting floral woody fragrance with notes of damask rose and amber.', 2499.00, 3499.00, 28, 4.8, 72, 60, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1541643600914-78b084683601?w=800"]', '{"Volume": "100ml", "Type": "Eau De Parfum"}', '["beauty", "perfume"]'),
(47, 8, 'GlowPro LED Facial Therapy Mask', 'glowpro-led-facial-mask', 'GlowPro', '7-color LED photon light therapy mask for targeted anti-aging acne care.', 3999.00, 5999.00, 33, 4.7, 42, 40, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1512290900673-700200411760?w=800"]', '{"Technology": "7-Color LED Light"}', '["beauty", "device"]'),
(48, 8, 'Keratin Repair Hair Treatment Serum', 'keratin-repair-hair-serum', 'HairDoc', 'Deep conditioning hair serum formulated to smooth frizz and protect from heat.', 499.00, 799.00, 37, 4.5, 190, 220, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800"]', '{"Volume": "100ml", "Hair Type": "Frizzy / Damaged"}', '["beauty", "haircare"]'),

-- ==========================================
-- CATEGORY 9: SPORTS (IDs: 49 - 54)
-- ==========================================
(49, 9, 'ProGrip Non-Slip TPE Yoga Mat', 'progrip-tpe-yoga-mat', 'ProGrip', '6mm extra thick eco-friendly non-slip exercise yoga mat with carrying strap.', 999.00, 1999.00, 50, 4.7, 340, 200, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800"]', '{"Thickness": "6mm", "Material": "TPE Eco-Friendly"}', '["sports", "fitness"]'),
(50, 9, 'PowerFit Cast Iron Dumbbell Set 10kg', 'powerfit-dumbbell-set-10kg', 'PowerFit', 'Heavy-duty adjustable dumbbells for home gym strength training.', 1999.00, 2999.00, 33, 4.6, 180, 80, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1517649763962-0c623266010b?w=800"]', '{"Weight": "10kg Pair", "Material": "Cast Iron"}', '["sports", "weights"]'),
(51, 9, 'Aerofast Speed Badminton Racket Pair', 'aerofast-badminton-racket-pair', 'Aerofast', 'Lightweight carbon fiber rackets with carrying bag and 3 shuttlecocks.', 1499.00, 2199.00, 31, 4.5, 115, 90, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800"]', '{"Frame": "Carbon Fiber"}', '["sports", "badminton"]'),
(52, 9, 'StrikePro Size 5 Match Football', 'strikepro-size-5-football', 'StrikePro', 'Thermally bonded water-resistant match football for all weather play.', 899.00, 1299.00, 30, 4.6, 150, 110, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1614632537190-23e4146777db?w=800"]', '{"Size": "Size 5", "Stitching": "Thermal Bonded"}', '["sports", "football"]'),
(53, 9, 'FlexCycle Magnetic Exercise Bike', 'flexcycle-exercise-bike', 'FlexCycle', 'Indoor exercise stationary bike with LCD digital monitor and magnetic resistance.', 12999.00, 16999.00, 23, 4.8, 62, 25, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800"]', '{"Flywheel": "6kg", "Resistance": "8-Level Magnetic"}', '["sports", "cardio"]'),
(54, 9, 'TrekMaster 45L Waterproof Hiking Backpack', 'trekmaster-45l-backpack', 'TrekMaster', 'Heavy duty 45L rucksack with built-in rain cover and trekking pole attachments.', 2499.00, 3499.00, 28, 4.7, 88, 70, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"]', '{"Capacity": "45 Liters", "Waterproof": "Included Rain Cover"}', '["sports", "outdoor"]'),

-- ==========================================
-- CATEGORY 10: GAMING (IDs: 55 - 60)
-- ==========================================
(55, 10, 'Vortex Pro Wireless Gaming Controller', 'vortex-pro-wireless-controller', 'Vortex', 'Ergonomic multi-platform wireless gamepad with customizable rear paddles and RGB.', 3999.00, 5499.00, 27, 4.8, 180, 85, TRUE, TRUE, TRUE, '["https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=800"]', '{"Battery": "20 Hours", "Compatibility": "PC / Switch / Mobile"}', '["gaming", "controller"]'),
(56, 10, 'HyperX Pro Mechanical RGB Keyboard', 'hyperx-mechanical-rgb-keyboard', 'HyperX', 'Tactile mechanical blue switches with dynamic per-key RGB backlighting.', 5999.00, 7999.00, 25, 4.8, 220, 60, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800"]', '{"Switches": "Mechanical Blue", "Layout": "Tenkeyless"}', '["gaming", "keyboard"]'),
(57, 10, 'Predator Ultra Curved Gaming Monitor 27"', 'predator-curved-gaming-monitor', 'Predator', '165Hz 1ms 1500R curved Quad HD gaming screen with FreeSync support.', 18999.00, 24999.00, 24, 4.7, 94, 30, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800"]', '{"Resolution": "2560 x 1440", "Refresh Rate": "165Hz"}', '["gaming", "monitor"]'),
(58, 10, 'AeroSurround 7.1 Gaming Headset', 'aerosurround-gaming-headset', 'Aero', '7.1 virtual surround sound headset with noise-cancelling detachable microphone.', 2999.00, 4299.00, 30, 4.5, 130, 90, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1599669454699-248893623440?w=800"]', '{"Drivers": "50mm Neodymium", "Audio": "7.1 Surround"}', '["gaming", "headset"]'),
(59, 10, 'CyberGlide Lightweight Wireless Gaming Mouse', 'cyberglide-wireless-mouse', 'CyberGlide', '62g ultra-lightweight wireless mouse with 26,000 DPI optical sensor.', 3499.00, 4999.00, 30, 4.9, 175, 75, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800"]', '{"Sensor": "26k DPI Optical", "Weight": "62g"}', '["gaming", "mouse"]'),
(60, 10, 'Throne Ergonomic Racing Gaming Chair', 'throne-racing-gaming-chair', 'Throne', 'High-density foam gaming chair with 180-degree recline and 4D armrests.', 14999.00, 19999.00, 25, 4.7, 85, 30, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800"]', '{"Recline": "180 Degrees", "Max Weight": "150kg"}', '["gaming", "chair"]'),

-- ==========================================
-- CATEGORY 11: GROCERIES (IDs: 61 - 66)
-- ==========================================
(61, 11, 'Organic Extra Virgin Olive Oil 1L', 'organic-extra-virgin-olive-oil', 'NaturePure', 'Cold-pressed 100% natural extra virgin olive oil ideal for healthy cooking.', 999.00, 1399.00, 28, 4.8, 160, 250, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800"]', '{"Volume": "1 Liter", "Type": "Cold-Pressed"}', '["groceries", "oil"]'),
(62, 11, 'Premium Roasted Almonds 500g', 'premium-roasted-almonds', 'NutriSelect', 'Crunchy oven-roasted California almonds rich in protein and fiber.', 499.00, 699.00, 28, 4.7, 310, 300, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=800"]', '{"Weight": "500g", "Type": "Roasted & Unsalted"}', '["groceries", "dry fruits"]'),
(63, 11, 'Artisanal Dark Chocolate 70% Pack of 3', 'artisanal-dark-chocolate-pack', 'CocoaCraft', 'Gourmet dark chocolate bars crafted with single-origin cocoa beans.', 399.00, 599.00, 33, 4.9, 215, 180, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"]', '{"Cocoa Content": "70%", "Pack Size": "3 x 100g"}', '["groceries", "chocolates"]'),
(64, 11, 'Organic Raw Wildflower Honey 500g', 'organic-raw-wildflower-honey', 'NaturePure', '100% pure unprocessed wild forest honey rich in antioxidants.', 349.00, 499.00, 30, 4.8, 190, 210, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800"]', '{"Weight": "500g", "Purity": "Unprocessed"}', '["groceries", "honey"]'),
(65, 11, 'Gourmet Roasted Coffee Beans 250g', 'gourmet-roasted-coffee-beans', 'BrewMaster', 'Whole Arabica roasted coffee beans with rich dark chocolate aroma.', 449.00, 649.00, 30, 4.7, 125, 150, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800"]', '{"Beans": "100% Arabica", "Roast": "Medium Dark"}', '["groceries", "coffee"]'),
(66, 11, 'Himalayan Pink Salt Fine Grain 1kg', 'himalayan-pink-salt-1kg', 'NaturePure', 'Pure unrefined Himalayan pink rock salt rich in 84 trace minerals.', 199.00, 299.00, 33, 4.6, 280, 400, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1607672632458-9eb5e271c471?w=800"]', '{"Weight": "1kg", "Grain": "Fine"}', '["groceries", "spices"]'),

-- ==========================================
-- CATEGORY 12: TOYS (IDs: 67 - 72)
-- ==========================================
(67, 12, 'BuildCraft RC Off-Road Monster Truck', 'buildcraft-rc-monster-truck', 'BuildCraft', '1:16 scale 4WD high-speed remote control car with rechargeable batteries.', 1999.00, 2999.00, 33, 4.6, 88, 70, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800"]', '{"Scale": "1:16", "Drive": "4WD"}', '["toys", "rc car"]'),
(68, 12, 'Educational Wooden Building Blocks', 'educational-wooden-building-blocks', 'PlaySmart', '50-piece colorful natural wood shape sorting puzzle blocks for kids.', 799.00, 1199.00, 33, 4.8, 140, 110, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800"]', '{"Pieces": "50 Wooden Blocks", "Age": "2+ Years"}', '["toys", "educational"]'),
(69, 12, 'Cute Giant Plush Teddy Bear 3 Feet', 'giant-plush-teddy-bear-3ft', 'HuggyToy', 'Ultra-soft hypoallergenic plush stuffed animal toy perfect for gifting.', 1299.00, 1899.00, 31, 4.7, 195, 90, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800"]', '{"Height": "3 Feet", "Material": "Soft Plush"}', '["toys", "soft toys"]'),
(70, 12, 'SpaceExplorer Solar Robot Kit 6-in-1', 'spaceexplorer-solar-robot-kit', 'SpaceExplorer', 'STEM solar-powered educational science robot kit for kids.', 999.00, 1499.00, 33, 4.5, 72, 85, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800"]', '{"Power": "Solar Energy", "Models": "6 Configurations"}', '["toys", "stem"]'),
(71, 12, 'MagnoTiles Magnetic Building Set 60 Pcs', 'magnotiles-magnetic-building-set', 'PlaySmart', 'Vibrant translucent magnetic tiles for 3D geometric construction.', 2499.00, 3499.00, 28, 4.9, 110, 60, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800"]', '{"Count": "60 Pieces", "Type": "Magnetic"}', '["toys", "puzzles"]'),
(72, 12, 'Velocity Pro Stunt Scooter for Kids', 'velocity-pro-stunt-scooter', 'Velocity', 'Durable aluminum frame kick scooter with LED light-up wheels.', 1899.00, 2699.00, 29, 4.6, 64, 50, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800"]', '{"Wheels": "LED Light Up", "Frame": "Aluminum"}', '["toys", "outdoor toys"]'),

-- ==========================================
-- CATEGORY 13: AUTOMOTIVE (IDs: 73 - 78)
-- ==========================================
(73, 13, 'AutoGlow High Pressure Car Washer 1800W', 'autoglow-high-pressure-car-washer', 'AutoGlow', 'Portable high-pressure washer for cleaning cars, bikes, and driveways.', 4999.00, 6999.00, 28, 4.5, 76, 40, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800"]', '{"Power": "1800W", "Pressure": "135 Bar"}', '["automotive", "car wash"]'),
(74, 13, 'DashCam Pro 4K Dual Front & Rear', 'dashcam-pro-4k-dual', 'SafeDrive', 'Night-vision dashboard camera with built-in GPS and parking monitor mode.', 6999.00, 9999.00, 30, 4.7, 110, 50, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"]', '{"Video": "4K UHD", "Screen": "3 Inch LCD"}', '["automotive", "dashcam"]'),
(75, 13, 'Digital Air Compressor Tire Inflator', 'digital-air-compressor-tire-inflator', 'AutoGlow', 'Compact 12V DC tire pump with auto shut-off and digital LCD pressure readout.', 1899.00, 2499.00, 24, 4.6, 210, 130, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=800"]', '{"Power": "12V DC", "Max Pressure": "150 PSI"}', '["automotive", "accessories"]'),
(76, 13, 'ArmorShine Microfiber Car Cleaning Cloth Set', 'armorshine-microfiber-cloth-set', 'ArmorShine', 'Pack of 6 ultra-plush 800GSM scratch-free microfiber drying towels.', 599.00, 999.00, 40, 4.8, 310, 200, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800"]', '{"Density": "800 GSM", "Count": "6 Towels"}', '["automotive", "cleaning"]'),
(77, 13, 'Bluetooth OBD2 Car Diagnostic Scanner', 'bluetooth-obd2-car-scanner', 'SafeDrive', 'Wireless OBD2 code reader to diagnose engine error lights on your smartphone.', 1299.00, 1899.00, 31, 4.4, 92, 90, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800"]', '{"Connection": "Bluetooth 4.0", "Compatibility": "All OBD2 Vehicles"}', '["automotive", "tools"]'),
(78, 13, 'ErgoDrive Memory Foam Car Seat Cushion', 'ergodrive-memory-foam-car-cushion', 'ErgoDrive', 'Orthopedic lumbar support memory foam cushion for comfortable long driving.', 1499.00, 2199.00, 31, 4.6, 145, 80, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800"]', '{"Fill": "Pure Memory Foam", "Cover": "Breathable Mesh"}', '["automotive", "comfort"]'),

-- ==========================================
-- CATEGORY 14: JEWELLERY (IDs: 79 - 84)
-- ==========================================
(79, 14, 'Solitaire Crystal Pendant Necklace', 'solitaire-crystal-pendant-necklace', 'LuxeGem', 'Sterling silver chain featuring cubic zirconia crystal pendant.', 1499.00, 2499.00, 40, 4.8, 135, 75, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800"]', '{"Metal": "925 Sterling Silver", "Stone": "Zirconia"}', '["jewellery", "pendant"]'),
(80, 14, 'Classic Gold Plated Bangle Bracelet', 'classic-gold-plated-bangle-bracelet', 'LuxeGem', 'Elegantly carved 18K gold-plated adjustable bangle bracelet.', 1999.00, 2999.00, 33, 4.6, 92, 60, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1611591475824-286153be3045?w=800"]', '{"Plating": "18K Gold Plated"}', '["jewellery", "bangle"]'),
(81, 14, 'Royal Emerald Cut Stud Earrings', 'royal-emerald-cut-stud-earrings', 'RoyalJewels', 'Sophisticated rhodium-plated emerald stone stud earrings.', 1299.00, 1799.00, 27, 4.7, 84, 85, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800"]', '{"Stone": "Emerald Cut CZ"}', '["jewellery", "earrings"]'),
(82, 14, 'Timeless Diamond Solitaire Ring', 'timeless-diamond-solitaire-ring', 'RoyalJewels', 'Sleek platinum plated solitaire ring set with a brilliant sparkling stone.', 2999.00, 4499.00, 33, 4.9, 110, 40, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800"]', '{"Band": "Platinum Plated", "Stone": "1 Carat CZ"}', '["jewellery", "ring"]'),
(83, 14, 'Handcrafted Pearl Choker Necklace Set', 'handcrafted-pearl-choker-necklace', 'LuxeGem', 'Traditional multi-strand freshwater cultured pearl choker with matching earrings.', 3499.00, 4999.00, 30, 4.8, 68, 30, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800"]', '{"Pearls": "Freshwater Cultured"}', '["jewellery", "pearls"]'),
(84, 14, 'Vintage Gemstone Charm Anklet', 'vintage-gemstone-charm-anklet', 'Aura', 'Dainty silver chain anklet adorned with small sapphire blue glass charms.', 799.00, 1199.00, 33, 4.5, 54, 90, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800"]', '{"Material": "Silver Plated Alloy"}', '["jewellery", "anklet"]'),

-- ==========================================
-- CATEGORY 15: PET SUPPLIES (IDs: 85 - 90)
-- ==========================================
(85, 15, 'PawCare Orthopedic Memory Foam Dog Bed', 'pawcare-orthopedic-memory-foam-dog-bed', 'PawCare', 'Comfortable washable memory foam bed designed for dogs and cats.', 2499.00, 3499.00, 28, 4.8, 165, 50, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800"]', '{"Fill": "Orthopedic Memory Foam", "Cover": "Removable Washable"}', '["pet-supplies", "dog bed"]'),
(86, 15, 'Interactive Laser & Feather Cat Toy', 'interactive-laser-feather-cat-toy', 'MeowFun', 'Automatic 360-degree rotating laser pointer with feather attachment for cats.', 899.00, 1299.00, 30, 4.5, 140, 100, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800"]', '{"Power": "USB Rechargeable"}', '["pet-supplies", "cat toy"]'),
(87, 15, 'Premium Stainless Steel Double Pet Bowl', 'premium-stainless-steel-double-pet-bowl', 'PawCare', 'Anti-spill non-slip silicone mat with two removable stainless steel feeding bowls.', 699.00, 999.00, 30, 4.7, 210, 140, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=800"]', '{"Capacity": "800ml x 2 Bowls", "Mat": "Non-Slip Silicone"}', '["pet-supplies", "pet bowl"]'),
(88, 15, 'Smart Auto Pet Food Feeder 4L', 'smart-auto-pet-food-feeder', 'PawCare', 'Programmable automatic pet feeder with digital timer control and voice recording.', 4999.00, 6999.00, 28, 4.8, 80, 35, TRUE, FALSE, FALSE, '["https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800"]', '{"Capacity": "4 Liters", "Power": "Dual Power Supply"}', '["pet-supplies", "feeder"]'),
(89, 15, 'Retractable Heavy Duty Dog Leash 5m', 'retractable-heavy-duty-dog-leash', 'PawCare', '5-meter durable nylon tape leash with quick brake & lock mechanism for large dogs.', 999.00, 1499.00, 33, 4.6, 120, 80, FALSE, TRUE, FALSE, '["https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800"]', '{"Length": "5 Meters", "Max Weight": "50kg"}', '["pet-supplies", "leash"]'),
(90, 15, 'Multi-Level Cat Tree Tower with Scratching Posts', 'multilevel-cat-tree-tower', 'MeowFun', 'Plush multi-level cat condo tower with sisal scratching posts and hammock.', 3999.00, 5499.00, 27, 4.9, 95, 25, FALSE, FALSE, FALSE, '["https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=800"]', '{"Height": "120 cm", "Posts": "Natural Sisal Rope"}', '["pet-supplies", "cat tree"]');

-- 5. Seed Sample Reviews
INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
(1, 1, 5, 'Absolute beast of a headphone! The noise cancellation is astonishingly good.'),
(2, 7, 5, 'Breathtaking 108MP camera and buttery smooth 120Hz display.'),
(1, 13, 5, 'The 3K OLED screen color accuracy is unbelievable for photo editing.');