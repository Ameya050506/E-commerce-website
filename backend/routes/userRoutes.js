const express = require('express');
const router = express.Router();
const { getAddresses, addAddress } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.route('/addresses')
  .get(protect, getAddresses)
  .post(protect, addAddress);

module.exports = router;