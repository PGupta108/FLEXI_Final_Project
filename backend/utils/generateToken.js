const jwt = require('jsonwebtoken');

module.exports = function (payload) {
  // payload should contain id, name, email
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};