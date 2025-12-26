const Instructions = () => {
  return (<div className="instructions">
    <h2>How to Use This Visualizer</h2>
    <ul>
      <li>Select a root note (A, A#, B, C, C#, D, D#, E, F, F#, G, G#)</li>
      <li>Choose a scale type (Major, Minor, Dorian, etc.)</li>
      <li>Specify a fret position (1-12) to show the notes in that hand position</li>
      <li>Adjust the number of strings (6-9)</li>
      <li>Set individual string root notes to customize tuning</li>
      <li>Red circles show the root note</li>
      <li>Blue circles show other notes in the selected scale</li>
      <li>Yellow circles show all notes on the fretboard</li>
      <li>Hover over notes to see their position details</li>
    </ul>
  </div>);
}

export default Instructions;
