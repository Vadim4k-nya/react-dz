import { useState } from 'react';

const initUsers = [
  { id: '1', name: 'user1', surname: 'surn1', age: 30 },
  { id: '2', name: 'user2', surname: 'surn2', age: 31 },
  { id: '3', name: 'user3', surname: 'surn3', age: 32 },
];

function User({ name, surname, age }) {
  return (
    <p>
      {name} {surname}, {age}
    </p>
  );
}

const ComponentsPassingStates = () => {
  const [users] = useState(initUsers);

  const items = users.map(user => {
    return (
      <User
        key={user.id}
        name={user.name}
        surname={user.surname}
        age={user.age}
      />
    );
  });

  return <div>{items}</div>;
};

export default ComponentsPassingStates;
