const pool = require('../config/db');

// @desc    Add product review
// @route   POST /api/reviews
exports.addReview = async (req, res) => {
  const { productId, rating, comment } = req.body;

  try {
    await pool.query(
      'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES (?, ?, ?, ?)',
      [req.user.id, productId, rating, comment]
    );

    // Recalculate product rating average
    const [ratings] = await pool.query(
      'SELECT AVG(rating) as avgRating, COUNT(*) as count FROM reviews WHERE product_id = ?',
      [productId]
    );

    const avgRating = parseFloat(ratings[0].avgRating || 0).toFixed(1);
    const reviewCount = ratings[0].count;

    await pool.query(
      'UPDATE products SET rating = ?, review_count = ? WHERE id = ?',
      [avgRating, reviewCount, productId]
    );

    res.status(201).json({ message: 'Review added successfully' });
  } catch (error) {
    console.error('Add Review Error:', error);
    res.status(500).json({ message: 'Error submitting review' });
  }
};

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
exports.getProductReviews = async (req, res) => {
  const { productId } = req.params;

  try {
    const [reviews] = await pool.query(
      `SELECT r.*, u.name AS user_name, u.avatar AS user_avatar 
       FROM reviews r
       JOIN users u ON r.user_id = u.id
       WHERE r.product_id = ? ORDER BY r.created_at DESC`,
      [productId]
    );
    res.json(reviews);
  } catch (error) {
    console.error('Get Reviews Error:', error);
    res.status(500).json({ message: 'Error fetching reviews' });
  }
};