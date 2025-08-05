// https://jsonplaceholder.typicode.com/users

import { useEffect, useState } from "react";
import UserList from "./UserList";

// 1. promise/then
// 2. async/await

const ContainerComponent = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => console.log(users), [users]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);
  return <UserList users={users} />;
};
export default ContainerComponent;
