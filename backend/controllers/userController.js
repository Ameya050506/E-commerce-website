const pool = require('../config/db');

// @desc    Get user saved addresses
// @route   GET /api/users/addresses
exports.getAddresses = async (req, res) => {
  try {
    const [addresses] = await pool.query(
      'SELECT * FROM addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC',
      [req.user.id]
    );
    res.json(addresses);
  } catch (error) {
    console.error('Get Addresses Error:', error);
    res.status(500).json({ message: 'Error loading saved addresses' });
  }
};

// @desc    Add new address
// @route   POST /api/users/addresses
exports.addAddress = async (req, res) => {
  const { fullName, phone, streetAddress, city, state, zipCode, isDefault } = req.body;

  try {
    if (isDefault) {
      await pool.query('UPDATE addresses SET is_default = FALSE WHERE user_id = ?', [req.user.id]);
    }

    const [result] = await pool.query(
      `INSERT INTO addresses (user_id, full_name, phone, street_address, city, state, zip_code, is_default) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, fullName, phone, streetAddress, city, state, zipCode, isDefault || false]
    );

    res.status(201).json({ id: result.insertId, message: 'Address saved successfully' });
  } catch (error) {
    console.error('Add Address Error:', error);
    res.status(500).json({ message: 'Error saving address' });
  }
};