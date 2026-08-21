const pool = require('../config/db');

// @desc    Get user cart items
// @route   GET /api/cart
exports.getCart = async (req, res) => {
  try {
    const [items] = await pool.query(
      `SELECT c.id AS cart_id, c.quantity, c.selected_color, c.selected_size, 
              p.id AS product_id, p.name, p.price, p.original_price, p.stock, p.images 
       FROM cart c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [req.user.id]
    );
    res.json(items);
  } catch (error) {
    console.error('Get Cart Error:', error);
    res.status(500).json({ message: 'Error retrieving cart' });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
exports.addToCart = async (req, res) => {
  const { productId, quantity = 1, selectedColor = null, selectedSize = null } = req.body;

  try {
    // Check existing item
    const [existing] = await pool.query(
      `SELECT id, quantity FROM cart 
       WHERE user_id = ? AND product_id = ? 
       AND (selected_color IS NULL OR selected_color = ?) 
       AND (selected_size IS NULL OR selected_size = ?)`,
      [req.user.id, productId, selectedColor, selectedSize]
    );

    if (existing.length > 0) {
      const newQty = existing[0].quantity + parseInt(quantity);
      await pool.query('UPDATE cart SET quantity = ? WHERE id = ?', [newQty, existing[0].id]);
    } else {
      await pool.query(
        'INSERT INTO cart (user_id, product_id, quantity, selected_color, selected_size) VALUES (?, ?, ?, ?, ?)',
        [req.user.id, productId, quantity, selectedColor, selectedSize]
      );
    }

    res.json({ message: 'Product added to cart' });
  } catch (error) {
    console.error('Add to Cart Error:', error);
    res.status(500).json({ message: 'Error adding product to cart' });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
exports.updateCartQuantity = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  try {
    if (quantity <= 0) {
      await pool.query('DELETE FROM cart WHERE id = ? AND user_id = ?', [id, req.user.id]);
    } else {
      await pool.query('UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?', [quantity, id, req.user.id]);
    }
    res.json({ message: 'Cart updated' });
  } catch (error) {
    console.error('Update Cart Error:', error);
    res.status(500).json({ message: 'Error updating cart' });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
exports.removeFromCart = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM cart WHERE id = ? AND user_id = ?', [id, req.user.id]);
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    console.error('Remove Cart Error:', error);
    res.status(500).json({ message: 'Error deleting item from cart' });
  }
};