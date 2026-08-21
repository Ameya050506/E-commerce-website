const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretjwtkey_ecom2026_change_in_prod', {
    expiresIn: '30d'
  });
};

module.exports = generateToken;