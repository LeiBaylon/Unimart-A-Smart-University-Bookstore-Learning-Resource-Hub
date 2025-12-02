/**
 * Cart Model
 * Database operations for shopping cart
 */

const { query } = require('../config/database');

class Cart {
  /**
   * Add item to cart
   */
  static async addItem(userId, productId, quantity, isRental = false) {
    // Check if item already exists
    const existing = await query(
      'SELECT * FROM cart WHERE user_id = $1 AND product_id = $2 AND is_rental = $3',
      [userId, productId, isRental]
    );

    let result;
    
    if (existing.rows.length > 0) {
      // Update quantity
      result = await query(
        `UPDATE cart 
         SET quantity = quantity + $1, updated_at = CURRENT_TIMESTAMP
         WHERE user_id = $2 AND product_id = $3 AND is_rental = $4
         RETURNING *`,
        [quantity, userId, productId, isRental]
      );
    } else {
      // Insert new item
      result = await query(
        `INSERT INTO cart (user_id, product_id, quantity, is_rental)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [userId, productId, quantity, isRental]
      );
    }

    return result.rows[0];
  }

  /**
   * Get user's cart with product details
   */
  static async getByUserId(userId) {
    const sql = `
      SELECT 
        c.id, c.quantity, c.is_rental,
        p.id as product_id, p.name, p.price, p.rental_price,
        p.stock_quantity, p.image_url, p.slug
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = $1 AND p.is_active = true
      ORDER BY c.created_at DESC
    `;
    
    const result = await query(sql, [userId]);
    return result.rows;
  }

  /**
   * Update cart item quantity
   */
  static async updateQuantity(cartItemId, userId, quantity) {
    const sql = `
      UPDATE cart 
      SET quantity = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2 AND user_id = $3
      RETURNING *
    `;
    
    const result = await query(sql, [quantity, cartItemId, userId]);
    return result.rows[0];
  }

  /**
   * Remove item from cart
   */
  static async removeItem(cartItemId, userId) {
    const sql = 'DELETE FROM cart WHERE id = $1 AND user_id = $2';
    await query(sql, [cartItemId, userId]);
  }

  /**
   * Clear user's cart
   */
  static async clearCart(userId) {
    const sql = 'DELETE FROM cart WHERE user_id = $1';
    await query(sql, [userId]);
  }

  /**
   * Get cart total
   */
  static async getCartTotal(userId) {
    const sql = `
      SELECT 
        SUM(
          CASE 
            WHEN c.is_rental THEN c.quantity * p.rental_price
            ELSE c.quantity * p.price
          END
        ) as total,
        COUNT(*) as item_count
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = $1 AND p.is_active = true
    `;
    
    const result = await query(sql, [userId]);
    return result.rows[0];
  }
}

module.exports = Cart;
