import { useState } from 'react';

const initDate = {
  year: 2025,
  month: 12,
  day: 31,
};

function getWeekday(date) {
  if (!date.year || !date.month || !date.day) return '';

  const value = new Date(Number(date.year), Number(date.month) - 1, Number(date.day));
  if (Number.isNaN(value.getTime())) return '';

  return value.toLocaleDateString('ru-RU', { weekday: 'long' });
}

const FormsObjectInputsBinding = () => {
  const [date, setDate] = useState(initDate);

  function handleChange(prop, event) {
    setDate({ ...date, [prop]: event.target.value });
  }

  return (
    <div>
      <input
        value={date.year}
        onChange={event => handleChange('year', event)}
      />
      <input
        value={date.month}
        onChange={event => handleChange('month', event)}
      />
      <input value={date.day} onChange={event => handleChange('day', event)} />

      <p>
        {date.year}-{date.month}-{date.day}
      </p>
      <p>День недели: {getWeekday(date)}</p>
    </div>
  );
};

export default FormsObjectInputsBinding;
