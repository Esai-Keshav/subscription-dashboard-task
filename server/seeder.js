const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const users = require('./data/users');
const plans = require('./data/plans');
const User = require('./models/userModel');
const Plan = require('./models/planModel');
const Subscription = require('./models/subscriptionModel');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Plan.deleteMany();
    await User.deleteMany();
    await Subscription.deleteMany();

    const usersWithHashedPasswords = [];
    for (let user of users) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password, salt);
      usersWithHashedPasswords.push({ ...user, password: hashedPassword });
    }

    const createdUsers = await User.insertMany(usersWithHashedPasswords);
    const adminUser = createdUsers[0]._id;
    await Plan.insertMany(plans);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Plan.deleteMany();
    await User.deleteMany();
    await Subscription.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
