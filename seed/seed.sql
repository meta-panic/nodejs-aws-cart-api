TRUNCATE TABLE cart_items RESTART IDENTITY CASCADE;
TRUNCATE TABLE carts RESTART IDENTITY CASCADE;

-- =========================
-- CARTS
-- =========================

INSERT INTO carts (id, user_id, created_at, updated_at, status)
VALUES
('2f3c1c2a-9c1a-4c7f-9c4a-11a1b2c3d4e5', '7a2d1c9f-5b3e-4d88-9a77-111aaa222bbb', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 hour', 'OPEN'),

('8d91c4aa-1f2b-4c77-9a3b-55cc66dd77ee', '9b88c1aa-2f3d-4e11-8c99-222bbb333ccc', NOW() - INTERVAL '10 hours', NOW() - INTERVAL '30 minutes', 'OPEN'),

('a11b22c3-d44e-4f55-8a66-778899aabbcc', 'c1d2e3f4-5555-6666-7777-88889999aaaa', NOW() - INTERVAL '5 days', NOW() - INTERVAL '3 days', 'ORDERED'),

('f1234567-89ab-4cde-9123-abcdef123456', 'd9c8b7a6-1234-4c5d-9e8f-0a1b2c3d4e5f', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day', 'ORDERED'),

('c0ffee12-3456-789a-bcde-f00dbeef9999', 'e1e2e3e4-e5e6-4e7f-8a9b-abcdefabcdef', NOW(), NOW(), 'OPEN');

-- =========================
-- CART ITEMS
-- =========================

INSERT INTO cart_items (cart_id, product_id, count)
VALUES
-- Cart 1
('2f3c1c2a-9c1a-4c7f-9c4a-11a1b2c3d4e5', '11111111-aaaa-4bbb-8ccc-000000000001', 1),
('2f3c1c2a-9c1a-4c7f-9c4a-11a1b2c3d4e5', '11111111-aaaa-4bbb-8ccc-000000000002', 2),
('2f3c1c2a-9c1a-4c7f-9c4a-11a1b2c3d4e5', '11111111-aaaa-4bbb-8ccc-000000000003', 1),

-- Cart 2
('8d91c4aa-1f2b-4c77-9a3b-55cc66dd77ee', '22222222-bbbb-4ccc-8ddd-000000000004', 1),
('8d91c4aa-1f2b-4c77-9a3b-55cc66dd77ee', '22222222-bbbb-4ccc-8ddd-000000000005', 3),
('8d91c4aa-1f2b-4c77-9a3b-55cc66dd77ee', '22222222-bbbb-4ccc-8ddd-000000000006', 1),

-- Order 1
('a11b22c3-d44e-4f55-8a66-778899aabbcc', '33333333-cccc-4ddd-8eee-000000000007', 1),
('a11b22c3-d44e-4f55-8a66-778899aabbcc', '33333333-cccc-4ddd-8eee-000000000008', 1),

-- Order 2
('f1234567-89ab-4cde-9123-abcdef123456', '44444444-dddd-4eee-8fff-000000000009', 1),
('f1234567-89ab-4cde-9123-abcdef123456', '44444444-dddd-4eee-8fff-000000000010', 2),

-- Grocery cart
('c0ffee12-3456-789a-bcde-f00dbeef9999', '55555555-eeee-4fff-8111-000000000011', 2),
('c0ffee12-3456-789a-bcde-f00dbeef9999', '55555555-eeee-4fff-8111-000000000012', 4),
('c0ffee12-3456-789a-bcde-f00dbeef9999', '55555555-eeee-4fff-8111-000000000013', 3);