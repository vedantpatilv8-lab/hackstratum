import User from '../models/User.js';

// STUB: This simulates a Stripe checkout session.
// To go live: install `stripe`, replace this function body with a real
// stripe.checkout.sessions.create() call using process.env.STRIPE_SECRET_KEY
// and process.env.STRIPE_PRO_PRICE_ID, and return the real session URL.
export const createCheckoutSession = async (req, res) => {
  try {
    const fakeSessionId = `cs_test_stub_${Date.now()}`;
    res.json({
      sessionId: fakeSessionId,
      // In real Stripe this would be a stripe.com checkout URL.
      // Here it points back to our own mock confirmation route.
      checkoutUrl: `/pro/mock-checkout?session=${fakeSessionId}`,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// STUB: In production this logic lives inside a Stripe webhook handler
// (checkout.session.completed event), verified with STRIPE_WEBHOOK_SECRET.
// Here we just trust the client since it's a local mock.
export const confirmMockPayment = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.isPro = true;
    await user.save();
    res.json({ message: 'Upgraded to Pro (mock payment)', isPro: true });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

export const getSubscriptionStatus = async (req, res) => {
  res.json({ isPro: req.user.isPro });
};