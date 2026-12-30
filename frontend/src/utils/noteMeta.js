const KEY = 'scribeflow-note-meta';

const empty = () => ({
  pins: [],
  favs: [],
  trash: [],
  shared: [],
  notebooks: {},
  reminders: {},
  tags: ['Afternoon', 'Book', 'Study', 'Health'],
});

export function loadMeta() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || 'null');
    return { ...empty(), ...(parsed || {}) };
  } catch {
    return empty();
  }
}

function save(meta) {
  localStorage.setItem(KEY, JSON.stringify(meta));
  return meta;
}

function toggle(list, id) {
  const key = String(id);
  return list.includes(key) ? list.filter((item) => item !== key) : [...list, key];
}

export function updateMeta(mutator) {
  const next = mutator(loadMeta());
  return save(next);
}

export function togglePin(id) {
  return updateMeta((meta) => ({ ...meta, pins: toggle(meta.pins, id) }));
}

export function toggleFav(id) {
  return updateMeta((meta) => ({ ...meta, favs: toggle(meta.favs, id) }));
}

export function toggleShared(id) {
  return updateMeta((meta) => ({ ...meta, shared: toggle(meta.shared, id) }));
}

export function moveToTrash(id) {
  return updateMeta((meta) => {
    const key = String(id);
    return {
      ...meta,
      trash: meta.trash.includes(key) ? meta.trash : [...meta.trash, key],
    };
  });
}

export function restoreNote(id) {
  const key = String(id);
  return updateMeta((meta) => ({
    ...meta,
    trash: meta.trash.filter((item) => item !== key),
  }));
}

export function setNotebook(id, notebook) {
  return updateMeta((meta) => ({
    ...meta,
    notebooks: { ...meta.notebooks, [String(id)]: notebook },
  }));
}

export function setReminder(id, date) {
  return updateMeta((meta) => ({
    ...meta,
    reminders: { ...meta.reminders, [String(id)]: date },
  }));
}

export function addTag(name) {
  const clean = name.trim();
  if (!clean) return loadMeta();
  return updateMeta((meta) => ({
    ...meta,
    tags: meta.tags.some((tag) => tag.toLowerCase() === clean.toLowerCase())
      ? meta.tags
      : [...meta.tags, clean],
  }));
}

export function renameTag(from, to) {
  const clean = to.trim();
  if (!clean) return loadMeta();
  return updateMeta((meta) => ({
    ...meta,
    tags: meta.tags.map((tag) => (tag === from ? clean : tag)),
  }));
}

export function deleteTag(name) {
  return updateMeta((meta) => ({
    ...meta,
    tags: meta.tags.filter((tag) => tag !== name),
  }));
}
