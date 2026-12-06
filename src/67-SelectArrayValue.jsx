import { useState } from 'react';

const texts = ['Москва', 'Санкт-Петербург', 'Казань', 'Новосибирск'];

const SelectArrayValue = () => {
  const [value, setValue] = useState('');

  const options = texts.map((text, index) => {
    return (
      <option key={index} value={index}>
        {text}
      </option>
    );
  });

  return (
    <div>
      <select value={value} onChange={event => setValue(event.target.value)}>
        {options}
      </select>
      <p>ваш выбор: {texts[value]}</p>
    </div>
  );
};

export default SelectArrayValue;
