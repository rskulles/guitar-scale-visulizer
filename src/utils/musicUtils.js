/**
 * @typedef {Object} NoteProperties
 * @property {string} NoteProperties.name
 * @property {number} NoteProperties.note
 * @property {number} NoteProperties.octave
 *
 */

/**
 * @typedef {Object} ScaleProperties
 * @property {string} ScaleProperties.name
 * @property {Array.<number>} NoteProperties.intervals
 *
 */

/**
 * Creates a NoteProperties
 * @param {string} name
 * @param {number} note
 * @param {number} octave
 * @returns {NoteProperties}
 */
export const createNote = (name, note, octave) => {
  return { name: name, note: note, octave: octave };
}

// Define musical notes and scales
export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

/** @type {Array.<NoteProperties>} */
export const STRINGS = [
  { name: 'E', note: 4, octave: 4 },
  { name: 'B', note: 11, octave: 3 },
  { name: 'G', note: 7, octave: 3 },
  { name: 'D', note: 2, octave: 3 },
  { name: 'A', note: 9, octave: 2 },
  { name: 'E', note: 4, octave: 2 },
  { name: 'B', note: 11, octave: 1 },
  { name: 'F#', note: 6, octave: 1 },
  { name: 'C#', note: 1, octave: 1 }
]

/**
 * Get the root notes for a particular number of strings
 * @param {number} numberStrings
 * @returns{Array.<NoteProperties>}
 */
export const getStrings = (numberStrings) => {
  if (numberStrings < 6 || numberStrings > 9) {
    return [];
  }
  return STRINGS.filter((_, i) => i < numberStrings);
}

/** @type {Array.<ScaleProperties>} */
export const SCALES = [
  { name: 'Major', intervals: [0, 2, 4, 5, 7, 9, 11] },
  { name: 'Minor', intervals: [0, 2, 3, 5, 7, 8, 10] },
  { name: 'Dorian', intervals: [0, 2, 3, 5, 7, 9, 10] },
  { name: 'Phrygian', intervals: [0, 1, 3, 5, 7, 8, 10] },
  { name: 'Lydian', intervals: [0, 2, 4, 6, 7, 9, 11] },
  { name: 'Mixolydian', intervals: [0, 2, 4, 5, 7, 9, 10] },
  { name: 'Locrian', intervals: [0, 1, 3, 5, 6, 8, 10] },
  { name: 'Chromatic', intervals: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }
];

// Function to get note index
export const getNoteIndex = (note) => {
  return NOTES.indexOf(note);
};

// Function to get note from index
export const getNoteFromIndex = (index) => {
  return NOTES[index % 12];
};

/**
 * Function to get scale notes
 * @param {string} rootNote
 * @param {string} scaleType
 */
export const getScaleNotes = (rootNote, scaleType) => {
  const rootIndex = getNoteIndex(rootNote);
  const scale = SCALES.find(s => s.name === scaleType);
  if (!scale) return [];

  return scale.intervals.map(interval => {
    const noteIndex = (rootIndex + interval) % 12;
    return getNoteFromIndex(noteIndex);
  });
};

/**
 * Gets a fret position given the root note for the string and requested note
 * @param {NoteProperties} stringNote - The root not of the string
 * @param {NoteProperties} note - The Target note we are getting the position of
 */
export const getFretPosition = (stringNote, note) => {
  const stringIndex = getNoteIndex(stringNote);
  const noteIndex = getNoteIndex(note);

  // Calculate the fret position
  let fret = (noteIndex - stringIndex) % 12;
  if (fret < 0) fret += 12;

  return fret;
};

