const pool = require('../config/db');

// @desc    Create new order
// @route   POST /api/orders
exports.createOrder = async (req, res) => {
  const { addressId, items, totalAmount, taxAmount, shippingAmount, paymentMethod } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No order items specified' });
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const trackingId = 'TRK' + Date.now() + Math.floor(Math.random() * 1000);

    const [orderResult] = await connection.query(
      `INSERT INTO orders (user_id, address_id, total_amount, tax_amount, shipping_amount, payment_method, tracking_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, addressId, totalAmount, taxAmount, shippingAmount, paymentMethod || 'Dummy Card', trackingId]
    );

    const orderId = orderResult.insertId;

    for (const item of items) {
      await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_name, product_image, price, quantity, selected_color, selected_size) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          orderId,
          item.product_id,
          item.name,
          Array.isArray(item.images) ? item.images[0] : item.images,
          item.price,
          item.quantity,
          item.selected_color || null,
          item.selected_size || null
        ]
      );
    }

    // Clear user cart after checkout
    await connection.query('DELETE FROM cart WHERE user_id = ?', [req.user.id]);

    await connection.commit();

    res.status(201).json({
      message: 'Order placed successfully',
      orderId,
      trackingId
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create Order Error:', error);
    res.status(500).json({ message: 'Failed to process order' });
  } finally {
    connection.release();
  }
};

// @desc    Get user order list
// @route   GET /api/orders
exports.getOrders = async (req, res) => {
  try {
    const [orders] = await pool.query(
      `SELECT o.*, a.street_address, a.city, a.state, a.zip_code
       FROM orders o
       JOIN addresses a ON o.address_id = a.id
       WHERE o.user_id = ? ORDER BY o.created_at DESC`,
      [req.user.id]
    );

    for (let order of orders) {
      const [items] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [order.id]);
      order.items = items;
    }

    res.json(orders);
  } catch (error) {
    console.error('Get Orders Error:', error);
    res.status(500).json({ message: 'Error retrieving orders' });
  }
};