module.exports = (req, res, next) => {
  const { description } = req.body;
  if (typeof description !== 'string' || !description.trim()) {
    return res.status(400).json({ error: 'Description is required and must be a non-empty string' });
  }
  next();
};