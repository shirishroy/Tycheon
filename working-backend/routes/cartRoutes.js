const express = require('express');
const router = express.Router();
const { clearCart, saveCartItem,getCartByEmail } = require('../sheets/cart');

// POST /api/cart/:email — replace the full cart for a user
// POST /api/cart/:email — replace the full cart for a user
router.post('/:email', async (req, res) => {
  const email = req.params.email;
  const { cartItems } = req.body;

  if (!cartItems || !Array.isArray(cartItems)) {
    return res.status(400).json({ error: 'Invalid cart data' });
  }

  try {
    await clearCart(email);

    // ✅ Deduplicate by perfumeId + size
    const uniqueItems = [];
    const seen = new Set();

    for (const item of cartItems) {
      const key = `${item.perfumeId}-${item.size}`;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueItems.push(item);
      }
    }

    for (const item of uniqueItems) {
      const { perfumeId, size, quantity } = item;
      await saveCartItem(email, perfumeId, size, quantity);
    }

    res.status(200).json({ message: 'Cart updated' });
  } catch (err) {
    console.error('❌ Error updating cart:', err);
    res.status(500).json({ error: 'Failed to update cart' });
  }
});


router.get('/:email', async (req, res) => {
  const { email } = req.params;
  try {
    const cart = await getCartByEmail(email); // make sure this is implemented
    res.json(cart || []);
  } catch (err) {
    console.error('❌ Failed to fetch cart:', err);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});


module.exports = router;