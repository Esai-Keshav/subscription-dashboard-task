const Subscription = require('../models/subscriptionModel');
const Plan = require('../models/planModel');
const Joi = require('joi');

const subscribeToPlan = async (req, res) => {
  const { planId } = req.params;
  const userId = req.user._id;

  try {
    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    const existingSubscription = await Subscription.findOne({
      user: userId,
      status: 'active',
    });

    if (existingSubscription) {
      return res
        .status(400)
        .json({ message: 'You already have an active subscription' });
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.duration);

    const subscription = await Subscription.create({
      user: userId,
      plan: planId,
      startDate,
      endDate,
      status: 'active',
    });

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getMySubscription = async (req, res) => {
  const userId = req.user._id;

  try {
    const subscription = await Subscription.findOne({
      user: userId,
      status: 'active',
    }).populate('plan');
    if (!subscription) {
      return res.status(404).json({ message: 'No active subscription found' });
    }
    res.json(subscription);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await Subscription.find({}).populate('user', 'name email').populate('plan', 'name');
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  subscribeToPlan,
  getMySubscription,
  getAllSubscriptions,
};
