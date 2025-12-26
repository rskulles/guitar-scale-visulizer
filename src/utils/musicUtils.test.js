import { expect, test } from 'vitest';
import * as Utils from './musicUtils.js';

console.log(Utils);

test("Test Note Creation", () => {

  let note = Utils.createNote("C#", Utils.getNoteIndex("C#"), 4);
  expect(note.name).toBe("C#");
  expect(note.note).toBe(1);
  expect(note.octave).toBe(4);

  note = Utils.createNote("E", Utils.getNoteIndex("E"), 2);
  expect(note.name).toBe("E");
  expect(note.note).toBe(4);
  expect(note.octave).toBe(2);

  note = Utils.createNote("B", Utils.getNoteIndex("B"), 1);
  expect(note.name).toBe("B");
  expect(note.note).toBe(11);
  expect(note.octave).toBe(1);
});

test("Test Get Strings", () => {
  let strings = Utils.getStrings(6);
  expect(strings.length).toBe(6);
  expect(strings[0].name).toBe("E");
  expect(strings[1].name).toBe("B");
  expect(strings[2].name).toBe("G");
  expect(strings[3].name).toBe("D");
  expect(strings[4].name).toBe("A");
  expect(strings[5].name).toBe("E");

  strings = Utils.getStrings(2);
  expect(strings).toEqual([]);

  strings = Utils.getStrings(10);
  expect(strings).toEqual([]);
});

test("Test Get Scale Notes Major", () => {

  const cMaj = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const gMaj = ['G', 'A', 'B', 'C', 'D', 'E', 'F#'];

  let notes = Utils.getScaleNotes("C", "Major");
  expect(notes).toEqual(cMaj);
  expect(notes).not.toEqual(gMaj);

  notes = Utils.getScaleNotes("G", "Major");
  expect(notes).toEqual(gMaj);
  expect(notes).not.toEqual(cMaj);

});


test("Test Get Scale Notes Minor", () => {
  const aMin = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const eMin = ['E', 'F#', 'G', 'A', 'B', 'C', 'D'];

  let notes = Utils.getScaleNotes("A", "Minor");
  expect(notes).toEqual(aMin);
  expect(notes).not.toEqual(eMin);

  notes = Utils.getScaleNotes("E", "Minor");
  expect(notes).toEqual(eMin);
  expect(notes).not.toEqual(aMin);

});

test("Test Get Fret Positions E String", () => {
  let fretPosition = Utils.getFretPosition("E", "F#");
  expect(fretPosition).toBe(2);

  fretPosition = Utils.getFretPosition("E", "A");
  expect(fretPosition).toBe(5);


  fretPosition = Utils.getFretPosition("E", "C#");
  expect(fretPosition).toBe(9);
})




