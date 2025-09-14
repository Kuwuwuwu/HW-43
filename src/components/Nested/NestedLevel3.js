import React, { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

function NestedLevel3() {
  const users = useContext(UserContext);

  return (
    <div>
      <h3>Користувачі:</h3>
      <ul>
        {users.map(u => <li key={u.id}>{u.name}</li>)}
      </ul>
    </div>
  );
}

export default NestedLevel3;