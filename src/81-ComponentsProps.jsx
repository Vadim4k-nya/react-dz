function Employee({ surname, name, patronymic, salary }) {
  return (
    <div>
      <p>
        {surname} {name} {patronymic}
      </p>
      <p>Зарплата: {salary}</p>
    </div>
  );
}

const ComponentsProps = () => {
  return (
    <div>
      <Employee
        surname="Иванов"
        name="Иван"
        patronymic="Иванович"
        salary="50000"
      />
      <Employee
        surname="Петров"
        name="Пётр"
        patronymic="Петрович"
        salary="60000"
      />
      <Employee
        surname="Сидоров"
        name="Сидор"
        patronymic="Сидорович"
        salary="70000"
      />
    </div>
  );
};

export default ComponentsProps;
