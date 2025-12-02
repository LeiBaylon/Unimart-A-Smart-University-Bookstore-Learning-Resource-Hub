/**
 * Product Model
 * Database operations for products table
 */

const { query } = require('../config/database');

class Product {
  /**
   * Create new product
   */
  static async create(productData) {
    const {
      name, slug, sku, categoryId, description, shortDescription,
      price, compareAtPrice, stockQuantity, lowStockThreshold,
      isbn, author, publisher, edition, isRentable, rentalPrice,
      imageUrl, tags
    } = productData;

    const sql = `
      INSERT INTO products (
        name, slug, sku, category_id, description, short_description,
        price, compare_at_price, stock_quantity, low_stock_threshold,
        isbn, author, publisher, edition, is_rentable, rental_price,
        image_url, tags
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *
    `;

    const values = [
      name, slug, sku, categoryId, description, shortDescription,
      price, compareAtPrice, stockQuantity || 0, lowStockThreshold || 10,
      isbn, author, publisher, edition, isRentable || false, rentalPrice,
      imageUrl, tags || []
    ];

    const result = await query(sql, values);
    return result.rows[0];
  }

  /**
   * Get all products with filters
   */
  static async findAll(filters = {}) {
    const { category, search, minPrice, maxPrice, isRentable, page = 1, limit = 20 } = filters;
    
    let sql = `
      SELECT p.*, c.name as category_name,
             COALESCE(AVG(pr.rating), 0) as avg_rating,
             COUNT(pr.id) as review_count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_reviews pr ON p.id = pr.product_id
      WHERE p.is_active = true
    `;
    
    const values = [];
    let paramCount = 1;

    if (category) {
      sql += ` AND c.slug = $${paramCount}`;
      values.push(category);
      paramCount++;
    }

    if (search) {
      sql += ` AND (p.name ILIKE $${paramCount} OR p.description ILIKE $${paramCount})`;
      values.push(`%${search}%`);
      paramCount++;
    }

    if (minPrice) {
      sql += ` AND p.price >= $${paramCount}`;
      values.push(minPrice);
      paramCount++;
    }

    if (maxPrice) {
      sql += ` AND p.price <= $${paramCount}`;
      values.push(maxPrice);
      paramCount++;
    }

    if (isRentable !== undefined) {
      sql += ` AND p.is_rentable = $${paramCount}`;
      values.push(isRentable);
      paramCount++;
    }

    sql += ` GROUP BY p.id, c.name ORDER BY p.created_at DESC`;
    sql += ` LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
    values.push(limit, (page - 1) * limit);

    const result = await query(sql, values);
    return result.rows;
  }

  /**
   * Get product by ID with details
   */
  static async findById(id) {
    const sql = `
      SELECT p.*, c.name as category_name,
             COALESCE(AVG(pr.rating), 0) as avg_rating,
             COUNT(pr.id) as review_count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_reviews pr ON p.id = pr.product_id
      WHERE p.id = $1 AND p.is_active = true
      GROUP BY p.id, c.name
    `;
    
    const result = await query(sql, [id]);
    
    if (result.rows.length > 0) {
      // Increment view count
      await query('UPDATE products SET views_count = views_count + 1 WHERE id = $1', [id]);
    }
    
    return result.rows[0];
  }

  /**
   * Get product by slug
   */
  static async findBySlug(slug) {
    const sql = `
      SELECT p.*, c.name as category_name,
             COALESCE(AVG(pr.rating), 0) as avg_rating,
             COUNT(pr.id) as review_count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN product_reviews pr ON p.id = pr.product_id
      WHERE p.slug = $1 AND p.is_active = true
      GROUP BY p.id, c.name
    `;
    
    const result = await query(sql, [slug]);
    return result.rows[0];
  }

  /**
   * Update product
   */
  static async update(id, updates) {
    const allowedFields = [
      'name', 'description', 'price', 'stock_quantity', 'category_id',
      'is_active', 'is_featured', 'image_url', 'tags'
    ];
    
    const fields = Object.keys(updates).filter(key => allowedFields.includes(key));
    
    if (fields.length === 0) {
      throw new Error('No valid fields to update');
    }

    const setClause = fields.map((field, idx) => `${field} = $${idx + 2}`).join(', ');
    const values = fields.map(field => updates[field]);
    
    const sql = `
      UPDATE products 
      SET ${setClause}, updated_at = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    
    const result = await query(sql, [id, ...values]);
    return result.rows[0];
  }

  /**
   * Update stock quantity
   */
  static async updateStock(id, quantityChange, changeType = 'sale') {
    const client = await query.pool.connect();
    
    try {
      await client.query('BEGIN');

      // Get current stock
      const currentStock = await client.query(
        'SELECT stock_quantity FROM products WHERE id = $1 FOR UPDATE',
        [id]
      );

      if (currentStock.rows.length === 0) {
        throw new Error('Product not found');
      }

      const oldQuantity = currentStock.rows[0].stock_quantity;
      const newQuantity = oldQuantity + quantityChange;

      if (newQuantity < 0) {
        throw new Error('Insufficient stock');
      }

      // Update stock
      await client.query(
        'UPDATE products SET stock_quantity = $1 WHERE id = $2',
        [newQuantity, id]
      );

      // Log inventory change
      await client.query(
        `INSERT INTO inventory_logs 
         (product_id, change_type, quantity_change, quantity_before, quantity_after)
         VALUES ($1, $2, $3, $4, $5)`,
        [id, changeType, quantityChange, oldQuantity, newQuantity]
      );

      await client.query('COMMIT');
      return newQuantity;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  /**
   * Delete product (soft delete)
   */
  static async delete(id) {
    const sql = 'UPDATE products SET is_active = false WHERE id = $1';
    await query(sql, [id]);
  }

  /**
   * Get featured products
   */
  static async getFeatured(limit = 10) {
    const sql = `
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_featured = true AND p.is_active = true
      ORDER BY p.created_at DESC
      LIMIT $1
    `;
    
    const result = await query(sql, [limit]);
    return result.rows;
  }

  /**
   * Get low stock products
   */
  static async getLowStock() {
    const sql = `
      SELECT id, name, sku, stock_quantity, low_stock_threshold
      FROM products
      WHERE stock_quantity <= low_stock_threshold
      AND is_active = true
      ORDER BY stock_quantity ASC
    `;
    
    const result = await query(sql);
    return result.rows;
  }
}

module.exports = Product;
