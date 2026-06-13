CREATE TABLE carts (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('OPEN', 'ORDERED'))
);

CREATE TABLE cart_items (
  cart_id UUID NOT NULL,
  product_id UUID NOT NULL,
  count INTEGER NOT NULL CHECK (count > 0),

  PRIMARY KEY (cart_id, product_id),

  FOREIGN KEY (cart_id)
    REFERENCES carts(id)
    ON DELETE CASCADE
);


