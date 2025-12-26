import React, { useState, useEffect } from 'react';
import './App.css';
import { NOTES, SCALES, getStrings, getScaleNotes, getFretPosition } from './utils/musicUtils';
import Instructions from "./components/instructions.jsx"
import StringTuning from "./components/StringTuning.jsx"

const GuitarScaleVisualizer = () => {
  const [rootNote, setRootNote] = useState('C');
  const [scaleType, setScaleType] = useState('Major');
  const [usePosition, setUsePosition] = useState(true);
  const [fretPosition, setFretPosition] = useState(1);
  const [numStrings, setNumStrings] = useState(6);
  const [stringRoots, setStringRoots] = useState([]);
  const [scaleNotes, setScaleNotes] = useState([]);
  const [fretPositions, setFretPositions] = useState([]);
  const [maxFrets, setMaxFrets] = useState(24)

  // Initialize string roots based on number of strings
  useEffect(() => {
    setStringRoots(getStrings(numStrings));
  }, [numStrings]);

  // Calculate scale notes and fret positions when inputs change
  useEffect(() => {
    const notes = getScaleNotes(rootNote, scaleType);
    setScaleNotes(notes);

    // Calculate fret positions for each string
    const positions = stringRoots.map(string => {
      return notes.map(note => {
        return {
          note,
          fret: getFretPosition(`${string.name}`, note)
        };
      });
    });

    setFretPositions(positions);
  }, [rootNote, scaleType, stringRoots]);

  // Update string root note
  const updateStringRoot = (index, newRoot) => {
    const newRoots = [...stringRoots];
    newRoots[index] = newRoot;
    setStringRoots(newRoots);
  };

  // Filter fret positions based on fret position
  const getFilteredFretPositions = () => {
    if (usePosition) {

      if (fretPosition === 1) {
        // First position: include open strings (fret 0) and frets 1-5
        return fretPositions.map(stringNotes =>
          stringNotes.filter(noteData =>
            noteData.fret === 0 || (noteData.fret >= 1 && noteData.fret <= 5)
          )
        );
      } else {
        // Other positions: only include frets in the range
        const minFret = fretPosition;
        const maxFret = fretPosition + 4;
        return fretPositions.map(stringNotes =>
          stringNotes.filter(noteData =>
            noteData.fret >= minFret && noteData.fret <= maxFret
          )
        );
      }
    } else {
      return fretPositions
    }
  };

  const filteredPositions = getFilteredFretPositions();

  // Get possible root notes for a string
  const getAlternateRoots = (stringNote, index, stringOctave) => {
    const baseNoteIndex = NOTES.indexOf(stringNote);
    const alternateRoots = [];

    // Add 7 semitones down and two above root
    for (let i = 7; i >= -2; i--) {
      const noteIndex = (baseNoteIndex - i + 12) % 12;
      console.log(`${index} - ${noteIndex}`);
      const note = NOTES[noteIndex];
      let octave = stringOctave;
      const shouldChangeOctave = (index < noteIndex && i > 0) || (index > noteIndex && i < 0);
      const direction = i > 0 ? -1 : 1;
      if (shouldChangeOctave) {
        octave += direction;
      }
      alternateRoots.push({ name: note, note: noteIndex, octave: octave });
    }

    return alternateRoots;
  };

  return (
    <div className="container">
      <header>
        <h1>Guitar Scale Visualizer</h1>
      </header>

      <div className="controls">
        <div className="control-group">
          <label htmlFor="root-note">Root</label>
          <select
            id="root-note"
            value={rootNote}
            onChange={(e) => setRootNote(e.target.value)}
          >
            {NOTES.map(note => (
              <option key={note} value={note}>{note}</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="scale-type">Scale Type</label>
          <select
            id="scale-type"
            value={scaleType}
            onChange={(e) => setScaleType(e.target.value)}
          >
            {SCALES.map(scale => (
              <option key={scale.name} value={scale.name}>{scale.name}</option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="use-position">Use Position</label>
          <input
            type="checkbox"
            id="use-position"
            checked={usePosition}
            value={usePosition}
            onChange={(e) => setUsePosition(Boolean(e.target.checked))} />
        </div>

        <div className="control-group">
          <label htmlFor="fret-position">Position</label>
          <input
            disabled={!usePosition}
            type="number"
            id="fret-position"
            min="1"
            max="20"
            value={fretPosition}
            onChange={(e) => setFretPosition(parseInt(e.target.value) || 1)} />
        </div>

        <div className="control-group">
          <label htmlFor="num-strings">Number of Strings</label>
          <select
            id="num-strings"
            value={numStrings}
            onChange={(e) => setNumStrings(parseInt(e.target.value))}
          >
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
          </select>
        </div>
      </div>

      <StringTuning stringRoots={stringRoots} getAlternateRoots={getAlternateRoots} />

      <div className="control-group">
        <label htmlFor='scale-disply'>Scale</label>
        <p id='scale-display'>{scaleNotes.map((x) => { return `${x} `; })} </p>
      </div>
      <div className="guitar-neck">
        <div className="strings">
          {stringRoots.map((string, stringIndex) => (
            <div key={stringIndex} className="string">
              <div className="fretboard">
                {Array.from({ length: maxFrets + 1 }, (_, fretIndex) => (
                  <div key={fretIndex} className="fret">
                    <div className="fret-number">{fretIndex}</div>
                    {filteredPositions[stringIndex] && filteredPositions[stringIndex].map((noteData, noteIndex) => {
                      if (noteData.fret === fretIndex) {
                        const isRoot = noteData.note === rootNote;
                        const isHighlighted = !isRoot && scaleNotes.includes(noteData.note);

                        return (
                          <div
                            key={noteIndex}
                            className={`note ${isRoot ? 'root' : ''} ${isHighlighted ? 'highlight' : ''}`}
                            title={`${noteData.note} on ${string.name} string`}
                          >
                            {noteData.note}
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="legend">
        <div className="legend-item">
          <div className="legend-color root"></div>
          <span>Root Note</span>
        </div>
        <div className="legend-item">
          <div className="legend-color highlight"></div>
          <span>Scale Note</span>
        </div>
      </div>

      <Instructions fretPosition={fretPosition} />
    </div>
  );
};

export default GuitarScaleVisualizer;

