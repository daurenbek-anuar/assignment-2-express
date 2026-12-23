const skillModel = require('../models/skillModel');
const profileModel = require('../models/profileModel');

function getSkills(req, res) {
  res.json(skillModel.getAll());
}

function getSkill(req, res) {
  const skill = skillModel.getById(Number(req.params.id));

  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.json(skill);
}

function createSkill(req, res) {
  const { profileId, name, level } = req.body;

  if (!profileModel.getById(profileId)) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  const skill = skillModel.create({ profileId, name, level });
  res.status(201).json(skill);
}

function updateSkill(req, res) {
  const { profileId, name, level } = req.body;

  if (!profileModel.getById(profileId)) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  const skill = skillModel.update(Number(req.params.id), { profileId, name, level });

  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.json(skill);
}

function deleteSkill(req, res) {
  const skill = skillModel.remove(Number(req.params.id));

  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.json({ message: 'Skill deleted', skill });
}

module.exports = { getSkills, getSkill, createSkill, updateSkill, deleteSkill };
