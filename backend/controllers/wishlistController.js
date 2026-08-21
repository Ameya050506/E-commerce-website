const pool = require('../config/db');

// @desc    Get user wishlist
// @route   GET /api/wishlist
exports.getWishlist = async (req, res) => {
  try {
    const [items] = await pool.query(
      `SELECT w.id AS wishlist_id, p.* 
       FROM wishlist w
       JOIN products p ON w.product_id = p.id
       WHERE w.user_id = ?`,
      [req.user.id]
    );
    res.json(items);
  } catch (error) {
    console.error('Get Wishlist Error:', error);
    res.status(500).json({ message: 'Error fetching wishlist' });
  }
};

// @desc    Toggle wishlist item
// @route   POST /api/wishlist/toggle
exports.toggleWishlist = async (req, res) => {
  const { productId } = req.body;

  try {
    const [existing] = await pool.query(
      'SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?',
      [req.user.id, productId]
    );

    if (existing.length > 0) {
      await pool.query('DELETE FROM wishlist WHERE id = ?', [existing[0].id]);
      res.json({ message: 'Removed from wishlist', inWishlist: false });
    } else {
      await pool.query('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)', [req.user.id, productId]);
      res.json({ message: 'Added to wishlist', inWishlist: true });
    }
  } catch (error) {
    console.error('Toggle Wishlist Error:', error);
    res.status(500).json({ message: 'Error modifying wishlist' });
  }
};