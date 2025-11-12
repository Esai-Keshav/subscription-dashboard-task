const express = require('express');
const router = express.Router();
const {
  subscribeToPlan,
  getMySubscription,
  getAllSubscriptions,
} = require('../controllers/subscriptionController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/subscribe/:planId', protect, subscribeToPlan);
router.get('/my-subscription', protect, getMySubscription);
router.get('/admin/subscriptions', protect, admin, getAllSubscriptions);

module.exports = router;
