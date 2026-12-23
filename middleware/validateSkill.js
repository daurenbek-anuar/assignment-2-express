const requiredFields = ['name', 'level'];

function validateSkill(req, res, next) {
  const body = req.body || {};

  for (const field of requiredFields) {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      return res.status(400).json({ error: `Field "${field}" is required` });
    }
  }

  if (!Number.isInteger(body.profileId)) {
    return res.status(400).json({ error: 'Field "profileId" must be a number' });
  }

  next();
}

module.exports = validateSkill;
