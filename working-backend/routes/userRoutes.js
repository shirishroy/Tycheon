const express = require('express')
const router = express.Router()
const { getUserByEmail } = require('../sheets/users') // make sure path is correct

router.get('/:email', async (req, res) => {
  try {
    const email = req.params.email
    const user = await getUserByEmail(email)
    if (!user) return res.status(404).send('User not found')
    res.json(user)
  } catch (err) {
    console.error('❌ Error fetching user:', err)
    res.status(500).send('Server error')
  }
})

module.exports = router
