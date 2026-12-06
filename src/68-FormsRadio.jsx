import { useState } from 'react';

const FormsRadio = () => {
  const [value, setValue] = useState('1');
  const [lang, setLang] = useState('');

  function changeHandler(event) {
    setValue(event.target.value);
  }

  function langHandler(event) {
    setLang(event.target.value);
  }

  return (
    <div>
      <div>
        <h3>Выбор значения</h3>
        <input
          type="radio"
          name="radio"
          value="1"
          checked={value === '1'}
          onChange={changeHandler}
        />
        <input
          type="radio"
          name="radio"
          value="2"
          checked={value === '2'}
          onChange={changeHandler}
        />
        <input
          type="radio"
          name="radio"
          value="3"
          checked={value === '3'}
          onChange={changeHandler}
        />
        <p>выбрано: {value}</p>
      </div>

      <div>
        <h3>Любимый язык программирования</h3>
        <input
          type="radio"
          name="lang"
          value="JavaScript"
          checked={lang === 'JavaScript'}
          onChange={langHandler}
        />
        JavaScript
        <input
          type="radio"
          name="lang"
          value="Python"
          checked={lang === 'Python'}
          onChange={langHandler}
        />
        Python
        <input
          type="radio"
          name="lang"
          value="Java"
          checked={lang === 'Java'}
          onChange={langHandler}
        />
        Java
        <p>
          ваш выбор: {lang}
          {lang === 'JavaScript' && ' — отличный выбор!'}
        </p>
      </div>
    </div>
  );
};

export default FormsRadio;
