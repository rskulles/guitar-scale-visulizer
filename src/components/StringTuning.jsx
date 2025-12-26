const StringTuning = ({ stringRoots, getAlternateRoots }) => {
  let roots = [];
  for (let i = 0; i < stringRoots.length; i++) {
    roots.push(stringRoots[i]);
  }
  roots = roots.reverse();

  return (<div className="string-controls">
    <h2>String Tuning</h2>
    <div className="string-root-container">
      {roots.map((note, index) => (
        <div key={index} className="string-root-control">
          <label>String {roots.length - index}</label>
          <select
            value={`${note.name}_${note.note}_${note.octave}`}
            onChange={(e) => {
              const [name, note, octave] = e.target.value.split('_');
              updateStringRoot(6 - index, { name: name, note: parseInt(note), octave: parseInt(octave) });
            }}
          >
            {getAlternateRoots(note.name, note.note, note.octave).map((root, rootIndex) => (
              <option key={rootIndex} value={`${root.name}_${root.note}_${root.octave}`}>
                {root.name}{root.octave}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  </div>);
}

export default StringTuning;
