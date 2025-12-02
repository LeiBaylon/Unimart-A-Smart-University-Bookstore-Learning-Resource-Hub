/**
 * Order Model
 * Database operations for orders and order items
 */

const { query } = require('../config/database');
const { v4: uuidv4 } = require('uuid');

class Order {
  /**
   * Create new order
   */
  static async create(orderData) {
    const {
      userId, items, subtotal, tax, shippingFee, discount, total,
      paymentMethod, shippingAddress, billingAddress
    } = orderData;

    const client = await query.pool.connect();
    
    try {
      await client.query('BEGIN');

      // Generate order number
      const orderNumber = `ORD-${Date.now()}-${uuidv4().substring(0, 8).toUpperCase()}`;

      // Create order
      const orderSql = `
        INSERT INTO orders (
          order_number, user_id, subtotal, tax, shipping_fee, discount, total,
          payment_method, shipping_address, billing_address
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *
      `;

      const orderResult = await client.query(orderSql, [
        orderNumber, userId, subtotal, tax, shippingFee, discount, total,
        paymentMethod, JSON.stringify(shippingAddress), JSON.stringify(billingAddress || shippingAddress)
      ]);

      const order = orderResult.rows[0];

      // Create order items
      for (const item of items) {
        await client.query(
          `INSERT INTO order_items (
            order_id, product_id, product_name, product_sku, 
            quantity, price, subtotal, is_rental, rental_due_date
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [
            order.id, item.productId, item.name, item.sku,
            item.quantity, item.price, item.subtotal,
            item.isRental || false, item.rentalDueDate || null
          ]
        );

        // Update product stock
        await client.query(
          'UPDATE products SET stock_quantity = stock_quantity - $1 WHERE id = $2',
          [item.quantity, item.productId]
        );

        // Log inventory change
        await client.query(
          `INSERT INTO inventory_logs 
           (product_id, change_type, quantity_change, quantity_before, quantity_after)
           SELECT $1, 'sale', $2, stock_quantity + $2, stock_quantity
           FROM products WHERE id = $1`,
          [item.productId, -item.quantity]
        );
      }

      // Clear user's cart
      await client.query('DELETE FROM cart WHERE user_id = $1', [userId]);

      await client.query('COMMIT');
      return order;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Get order by ID with items
   */
  static async findById(orderId, userId = null) {
    let sql = `
      SELECT o.*, 
             json_agg(
               json_build_object(
                 'id', oi.id,
                 'productId', oi.product_id,
                 'productName', oi.product_name,
                 'productSku', oi.product_sku,
                 'quantity', oi.quantity,
                 'price', oi.price,
                 'subtotal', oi.subtotal,
                 'isRental', oi.is_rental,
                 'rentalDueDate', oi.rental_due_date
               )
             ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.id = $1
    `;

    const params = [orderId];

    if (userId) {
      sql += ' AND o.user_id = $2';
      params.push(userId);
    }

    sql += ' GROUP BY o.id';

    const result = await query(sql, params);
    return result.rows[0];
  }

  /**
   * Get user's orders
   */
  static async findByUserId(userId, limit = 20, offset = 0) {
    const sql = `
      SELECT o.*, COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE o.user_id = $1
      GROUP BY o.id
      ORDER BY o.created_at DESC
      LIMIT $2 OFFSET $3
    `;
    
    const result = await query(sql, [userId, limit, offset]);
    return result.rows;
  }

  /**
   * Get all orders (admin)
   */
  static async findAll(filters = {}) {
    const { status, page = 1, limit = 20 } = filters;
    
    let sql = `
      SELECT o.*, 
             u.email, u.first_name, u.last_name,
             COUNT(oi.id) as item_count
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN order_items oi ON o.id = oi.order_id
      WHERE 1=1
    `;

    const values = [];
    let paramCount = 1;

    if (status) {
      sql += ` AND o.status = $${paramCount}`;
      values.push(status);
      paramCount++;
    }

    sql += ` GROUP BY o.id, u.id ORDER BY o.created_at DESC`;
    sql += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    values.push(limit, (page - 1) * limit);

    const result = await query(sql, values);
    return result.rows;
  }

  /**
   * Update order status
   */
  static async updateStatus(orderId, status) {
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
    
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid order status');
    }

    let additionalSet = '';
    if (status === 'shipped') {
      additionalSet = ', shipped_at = CURRENT_TIMESTAMP';
    } else if (status === 'delivered') {
      additionalSet = ', delivered_at = CURRENT_TIMESTAMP';
    } else if (status === 'cancelled') {
      additionalSet = ', cancelled_at = CURRENT_TIMESTAMP';
    }

    const sql = `
      UPDATE orders 
      SET status = $1, updated_at = CURRENT_TIMESTAMP${additionalSet}
      WHERE id = $2
      RETURNING *
    `;
    
    const result = await query(sql, [status, orderId]);
    return result.rows[0];
  }

  /**
   * Get order statistics
   */
  static async getStatistics(startDate, endDate) {
    const sql = `
      SELECT 
        COUNT(*) as total_orders,
        SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) as completed_orders,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_orders,
        SUM(CASE WHEN status != 'cancelled' THEN total ELSE 0 END) as total_revenue,
        AVG(CASE WHEN status != 'cancelled' THEN total ELSE NULL END) as avg_order_value
      FROM orders
      WHERE created_at BETWEEN $1 AND $2
    `;
    
    const result = await query(sql, [startDate, endDate]);
    return result.rows[0];
  }
}

module.exports = Order;
