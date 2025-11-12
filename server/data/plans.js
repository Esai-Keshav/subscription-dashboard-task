const plans = [
  {
    name: 'Basic',
    price: 10,
features: [
      'Up to 5 projects',
      '1GB storage',
      'Basic analytics'],
    duration: 30,
  },
  {
    name: 'Standard',
    price: 25,
   features: [
      'Unlimited projects',
      '10GB storage',
      'Advanced analytics',
      'Priority support',
      'Custom templates'],
    duration: 90,
  },
  {
    name: 'Premium',
    price:50,
 features: [
      'Unlimited projects',
      '50GB storage',
      'Advanced analytics + reports',
      '24/7 phone support',
      'Custom templates + branding',
      '20 team members',
      'Full API access',
      'Multiple custom domains'],
    duration: 180,
  },
    {
    name: 'Yearly',
    price: 400,
features: [
      'Unlimited projects',
      '50GB storage',
      'Advanced analytics + reports',
      '24/7 phone support',
      'Custom templates + branding',
      '20 team members',
      'Full API access',
      'Multiple custom domains',
      'Enterprise security',
      'SLA guarantee'],
    duration: 365,
  }
];

module.exports = plans;
