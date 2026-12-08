function User({ name, surname, age }) {
  return (
    <tr>
      <td>{name}</td>
      <td>{surname}</td>
      <td>{age}</td>
    </tr>
  );
}

const users = [
  { id: '1', name: 'user1', surn: 'surn1', age: 30 },
  { id: '2', name: 'user2', surn: 'surn2', age: 31 },
  { id: '3', name: 'user3', surn: 'surn3', age: 32 },
];

const ComponentsChildLoop = () => {
  const rows = users.map(user => {
    return (
      <User
        key={user.id}
        name={user.name}
        surname={user.surn}
        age={user.age}
      />
    );
  });

  return (
    <table>
      <tbody>{rows}</tbody>
    </table>
  );
};

export default ComponentsChildLoop;
