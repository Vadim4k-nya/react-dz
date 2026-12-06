import { useState } from 'react';

const InputSeveral = () => {
  const [values, setValues] = useState(['', '', '', '', '']);

  function handleChange(index, event) {
    const next = [...values];
    next[index] = event.target.value;
    setValues(next);
  }

  const sum = values.reduce((acc, value) => acc + Number(value || 0), 0);
  const average = sum / values.length;

  return (
    <div>
      {values.map((value, index) => (
        <input
          key={index}
          value={value}
          onChange={event => handleChange(index, event)}
        />
      ))}
      <p>Среднее арифметическое: {average}</p>
    </div>
  );
};

export default InputSeveral;
