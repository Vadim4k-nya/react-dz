import { useState } from 'react';

const FormsArrayInputsBinding = () => {
  const [notes, setNotes] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  function changeHandler(index, event) {
    setNotes([
      ...notes.slice(0, index),
      event.target.value,
      ...notes.slice(index + 1),
    ]);
  }

  const sum = notes.reduce((acc, note) => acc + Number(note || 0), 0);
  const average = sum / notes.length;

  const inputs = notes.map((note, index) => {
    return (
      <input
        key={index}
        value={note}
        onChange={event => changeHandler(index, event)}
      />
    );
  });

  return (
    <div>
      {inputs}
      <p>Среднее арифметическое: {average}</p>
    </div>
  );
};

export default FormsArrayInputsBinding;
