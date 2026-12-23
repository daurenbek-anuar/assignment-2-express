const profileModel = require('../models/profileModel');
const skillModel = require('../models/skillModel');

function getProfiles(req, res) {
  res.json(profileModel.getAll());
}

function getProfile(req, res) {
  const profile = profileModel.getById(Number(req.params.id));

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
}

function createProfile(req, res) {
  const { name, email, title, bio } = req.body;
  const profile = profileModel.create({ name, email, title, bio });
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const { name, email, title, bio } = req.body;
  const profile = profileModel.update(Number(req.params.id), { name, email, title, bio });

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
}

function deleteProfile(req, res) {
  const profile = profileModel.remove(Number(req.params.id));

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  // skills of a deleted profile are not needed anymore
  skillModel.removeByProfile(profile.id);
  res.json({ message: 'Profile deleted', profile });
}

module.exports = { getProfiles, getProfile, createProfile, updateProfile, deleteProfile };
