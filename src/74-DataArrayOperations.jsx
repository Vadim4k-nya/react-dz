import { useState } from 'react';

const DataArrayOperations = () => {
  const [notes, setNotes] = useState([1, 2, 3, 4, 5]);
  const [value, setValue] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  function handleLiClick(index) {
    const squared = Number(notes[index]) ** 2;

    setNotes(notes.map((note, i) => (i === index ? squared : note)));
    setValue(String(squared));
    setEditIndex(index);
  }

  function remove(index) {
    setNotes(notes.filter((note, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setValue('');
    }
  }

  function handleBlur() {
    if (editIndex === null) return;

    setNotes(notes.map((note, i) => (i === editIndex ? value : note)));
  }

  function reverse() {
    setNotes([...notes].reverse());
  }

  const result = notes.map((note, index) => {
    return (
      <li key={index} onClick={() => handleLiClick(index)}>
        {note}
        <button
          onClick={event => {
            event.stopPropagation();
            remove(index);
          }}
        >
          ×
        </button>
      </li>
    );
  });

  return (
    <div>
      <ul>{result}</ul>

      <input
        value={value}
        onChange={event => setValue(event.target.value)}
        onBlur={handleBlur}
      />

      <button onClick={reverse}>перевернуть</button>
    </div>
  );
};

export default DataArrayOperations;
