import { useState } from 'react';

function getBirthYear(age) {
  return new Date().getFullYear() - age;
}

function toCelsius(fahrenheit) {
  return (((fahrenheit - 32) * 5) / 9).toFixed(1);
}

const InputFunction = () => {
  const [age, setAge] = useState(0);
  const [fahrenheit, setFahrenheit] = useState(0);

  return (
    <div>
      <div>
        <input value={age} onChange={event => setAge(event.target.value)} />
        <p>Год рождения: {getBirthYear(age)}</p>
      </div>

      <div>
        <input
          value={fahrenheit}
          onChange={event => setFahrenheit(event.target.value)}
        />
        <p>Цельсий: {toCelsius(fahrenheit)}</p>
      </div>
    </div>
  );
};

export default InputFunction;
