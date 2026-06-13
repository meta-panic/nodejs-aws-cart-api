import { Injectable, Inject } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Cart, CartStatuses } from '../models';
import { PutCartPayload } from 'src/order/type';
import { Pool } from 'pg';

@Injectable()
export class CartService {
  constructor(@Inject('PG_CONNECTION') private pool: Pool) {}

  async findByUserId(userId: string): Promise<Cart | null> {
    const { rows: cartRows } = await this.pool.query(
      'SELECT id, user_id, created_at, updated_at, status FROM carts WHERE user_id = $1',
      [userId]
    );

    if (cartRows.length === 0) {
      return null;
    }

    const cart = cartRows[0];
    const { rows: itemRows } = await this.pool.query(
      'SELECT product_id, count FROM cart_items WHERE cart_id = $1',
      [cart.id]
    );

    const items = itemRows.map(row => ({
      product: {
        id: row.product_id,
        title: 'Product Title',
        description: 'Product Description',
        price: 0,
      },
      count: row.count,
    }));

    return {
      id: cart.id,
      user_id: cart.user_id,
      created_at: new Date(cart.created_at).getTime(),
      updated_at: new Date(cart.updated_at).getTime(),
      status: cart.status,
      items,
    };
  }

  async createByUserId(user_id: string): Promise<Cart> {
    const id = randomUUID();
    const created_at = new Date();
    const status = CartStatuses.OPEN;

    await this.pool.query(
      'INSERT INTO carts (id, user_id, created_at, updated_at, status) VALUES ($1, $2, $3, $4, $5)',
      [id, user_id, created_at, created_at, status]
    );

    return {
      id,
      user_id,
      created_at: created_at.getTime(),
      updated_at: created_at.getTime(),
      status,
      items: [],
    };
  }

  async findOrCreateByUserId(userId: string): Promise<Cart> {
    const userCart = await this.findByUserId(userId);

    if (userCart) {
      return userCart;
    }

    return this.createByUserId(userId);
  }

  async updateByUserId(userId: string, payload: PutCartPayload): Promise<Cart> {
    const userCart = await this.findOrCreateByUserId(userId);

    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');

      const { rows } = await client.query(
        'SELECT count FROM cart_items WHERE cart_id = $1 AND product_id = $2',
        [userCart.id, payload.product.id]
      );

      if (rows.length === 0 && payload.count > 0) {
        await client.query(
          'INSERT INTO cart_items (cart_id, product_id, count) VALUES ($1, $2, $3)',
          [userCart.id, payload.product.id, payload.count]
        );
      } else if (payload.count === 0) {
        await client.query(
          'DELETE FROM cart_items WHERE cart_id = $1 AND product_id = $2',
          [userCart.id, payload.product.id]
        );
      } else {
        await client.query(
          'UPDATE cart_items SET count = $1 WHERE cart_id = $2 AND product_id = $3',
          [payload.count, userCart.id, payload.product.id]
        );
      }

      await client.query(
        'UPDATE carts SET updated_at = $1 WHERE id = $2',
        [new Date(), userCart.id]
      );

      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }

    return (await this.findByUserId(userId)) as Cart;
  }

  async removeByUserId(userId: string): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const { rows } = await client.query('SELECT id FROM carts WHERE user_id = $1', [userId]);
      if (rows.length > 0) {
        const cartId = rows[0].id;
        await client.query('DELETE FROM cart_items WHERE cart_id = $1', [cartId]);
        await client.query('DELETE FROM carts WHERE id = $1', [cartId]);
      }
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  }
}
