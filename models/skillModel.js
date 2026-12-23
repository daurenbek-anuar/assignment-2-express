// profileId shows which profile the skill belongs to
let skills = [
  { id: 1, profileId: 1, name: 'Java', level: 'Intermediate' },
  { id: 2, profileId: 1, name: 'PostgreSQL', level: 'Beginner' },
  { id: 3, profileId: 2, name: 'Figma', level: 'Advanced' }
];

let nextId = 4;

function getAll() {
  return skills;
}

function getById(id) {
  return skills.find(s => s.id === id);
}

function create(data) {
  const skill = { id: nextId, ...data };
  nextId++;
  skills.push(skill);
  return skill;
}

function update(id, data) {
  const skill = getById(id);
  if (!skill) return null;

  Object.assign(skill, data);
  return skill;
}

function remove(id) {
  const skill = getById(id);
  if (!skill) return null;

  skills = skills.filter(s => s.id !== id);
  return skill;
}

function removeByProfile(profileId) {
  skills = skills.filter(s => s.profileId !== profileId);
}

module.exports = { getAll, getById, create, update, remove, removeByProfile };
