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

const ComponentsChildArray = () => {
  return (
    <table>
      <tbody>
        <User name={users[0].name} surname={users[0].surn} age={users[0].age} />
        <User name={users[1].name} surname={users[1].surn} age={users[1].age} />
        <User name={users[2].name} surname={users[2].surn} age={users[2].age} />
      </tbody>
    </table>
  );
};

export default ComponentsChildArray;
