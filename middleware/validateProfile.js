const requiredFields = ['name', 'email', 'title', 'bio'];

function validateProfile(req, res, next) {
  // body is undefined if the request was sent without JSON
  const body = req.body || {};

  for (const field of requiredFields) {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      return res.status(400).json({ error: `Field "${field}" is required` });
    }
  }

  if (!body.email.includes('@')) {
    return res.status(400).json({ error: 'Email is not valid' });
  }

  next();
}

module.exports = validateProfile;
