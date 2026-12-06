import { useState } from 'react';

const InputOutput = () => {
  const [value, setValue] = useState('');

  function handleChange(event) {
    setValue(event.target.value);
  }

  return (
    <div>
      <input value={value} onChange={handleChange} />
      <p>Символов: {value.length}</p>
    </div>
  );
};

export default InputOutput;
