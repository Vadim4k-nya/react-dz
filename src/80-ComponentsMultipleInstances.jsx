function User() {
  return <p>данные юзера</p>;
}

const ComponentsMultipleInstances = () => {
  return (
    <div>
      <User />
      <User />
      <User />
    </div>
  );
};

export default ComponentsMultipleInstances;
