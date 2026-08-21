const pool = require('../config/db');

// @desc    Get all products with searching, filtering & pagination
// @route   GET /api/products
exports.getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      brand,
      minPrice,
      maxPrice,
      rating,
      sort,
      isFeatured,
      isFlashSale,
      isDealOfDay,
      page = 1,
      limit = 100
    } = req.query;

    let query = `
      SELECT p.*, c.name AS category_name, c.slug AS category_slug 
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    // Search query matching product name, brand, or description
    if (search && search.trim() !== '' && search !== 'undefined') {
      query += ` AND (LOWER(p.name) LIKE ? OR LOWER(p.brand) LIKE ? OR LOWER(p.description) LIKE ?)`;
      const searchParam = `%${search.trim().toLowerCase()}%`;
      params.push(searchParam, searchParam, searchParam);
    }

    // Category filtering (matches category slug or category ID)
    if (category && category !== 'all' && category !== '' && category !== 'undefined') {
      query += ` AND (c.slug = ? OR c.name = ?)`;
      params.push(category, category);
    }

    if (brand && brand !== 'all' && brand !== '') {
      query += ` AND LOWER(p.brand) = ?`;
      params.push(brand.toLowerCase());
    }

    if (minPrice && !isNaN(minPrice)) {
      query += ` AND p.price >= ?`;
      params.push(parseFloat(minPrice));
    }

    if (maxPrice && !isNaN(maxPrice)) {
      query += ` AND p.price <= ?`;
      params.push(parseFloat(maxPrice));
    }

    if (rating && !isNaN(rating)) {
      query += ` AND p.rating >= ?`;
      params.push(parseFloat(rating));
    }

    if (isFeatured === 'true') {
      query += ` AND p.is_featured = TRUE`;
    }

    if (isFlashSale === 'true') {
      query += ` AND p.is_flash_sale = TRUE`;
    }

    if (isDealOfDay === 'true') {
      query += ` AND p.is_deal_of_day = TRUE`;
    }

    // Sorting logic
    switch (sort) {
      case 'price_asc':
        query += ` ORDER BY p.price ASC`;
        break;
      case 'price_desc':
        query += ` ORDER BY p.price DESC`;
        break;
      case 'rating_desc':
        query += ` ORDER BY p.rating DESC`;
        break;
      case 'newest':
        query += ` ORDER BY p.created_at DESC`;
        break;
      case 'discount_desc':
        query += ` ORDER BY p.discount DESC`;
        break;
      default:
        query += ` ORDER BY p.id ASC`;
    }

    // Pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ` LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const [products] = await pool.query(query, params);
    res.json(products);
  } catch (error) {
    console.error('Get Products Error:', error);
    res.status(500).json({ message: 'Error retrieving products' });
  }
};

// @desc    Get single product by ID or Slug
// @route   GET /api/products/:identifier
exports.getProductById = async (req, res) => {
  const { identifier } = req.params;

  try {
    const isId = !isNaN(identifier);
    const query = `
      SELECT p.*, c.name AS category_name, c.slug AS category_slug 
      FROM products p
      JOIN categories c ON p.category_id = c.id
      WHERE ${isId ? 'p.id = ?' : 'p.slug = ?'}
    `;

    const [products] = await pool.query(query, [identifier]);

    if (products.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(products[0]);
  } catch (error) {
    console.error('Get Product By ID Error:', error);
    res.status(500).json({ message: 'Error retrieving product details' });
  }
};

// @desc    Get all categories
// @route   GET /api/products/categories/all
exports.getCategories = async (req, res) => {
  try {
    const [categories] = await pool.query('SELECT * FROM categories ORDER BY name ASC');
    res.json(categories);
  } catch (error) {
    console.error('Get Categories Error:', error);
    res.status(500).json({ message: 'Error retrieving categories' });
  }
};