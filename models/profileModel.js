let profiles = [
  {
    id: 1,
    name: 'Dauren',
    email: 'daurenbekanuar4@gmail.com',
    title: 'Python Backend Developer',
    bio: 'Software Engineering student at AITU, group SE-2514'
  },
  {
    id: 2,
    name: 'Sayat',
    email: 'SayatMaksatuly@gmail.com',
    title: 'Forntend Developer',
    bio: 'Designs mobile apps'
  }
];

let nextId = 3;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find(p => p.id === id);
}

function create(data) {
  const profile = { id: nextId, ...data };
  nextId++;
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);
  if (!profile) return null;

  Object.assign(profile, data);
  return profile;
}

function remove(id) {
  const profile = getById(id);
  if (!profile) return null;

  profiles = profiles.filter(p => p.id !== id);
  return profile;
}

module.exports = { getAll, getById, create, update, remove };
