const sessioIdToUserMap = new Map();

export function setUser(id, user) {
  sessioIdToUserMap.set(id, user);
}

export function getUser(id) {
  return sessioIdToUserMap.get(id);
}
