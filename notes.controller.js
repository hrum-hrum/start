const { readFile, writeFile } = require('fs/promises');
const path = require('path');
const chalk = require('chalk').default;

const filePath = path.join(__dirname, 'db.json');

function normalizeNotes(data) {
  if (Array.isArray(data)) {
    return data;
  }

  if (data && typeof data === 'object') {
    return Object.values(data);
  }

  return [];
}

async function getNotes() {
  try {
    const data = await readFile(filePath, 'utf8');
    return data.trim() ? normalizeNotes(JSON.parse(data)) : [];
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
}

async function addNote(title) {
  const notes = await getNotes();

  const note = {
    id: Date.now().toString(),
    title,
  };

  notes.push(note);
  await writeFile(filePath, JSON.stringify(notes, null, 2));

  console.log(chalk.green('Note added:'), note);
  return note;
}

async function removeNote(id) {
  const notes = await getNotes();

  const updatedNotes = notes.filter((note) => note.id !== id);
  await writeFile(filePath, JSON.stringify(updatedNotes, null, 2));

  console.log(chalk.red(`Note with id ${id} removed`));
}

async function printNotes() {
  const notes = await getNotes();
  console.log(chalk.blue('Notes list:'), notes);
  return notes;
}

module.exports = {
  addNote,
  removeNote,
  printNotes,
};
