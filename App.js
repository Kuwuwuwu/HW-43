import React, { useState } from 'react';
import { UserContext } from './context/UserContext';
import NestedLevel1 from './components/Nested/NestedLevel1';

function App() {
  const [users] = useState([
    { id: 1, name: 'Anna' },
    { id: 2, name: 'Bohdan' },
    { id: 3, name: 'Svitlana' }
  ]);

  return (
    <UserContext.Provider value={users}>
      <h1>Контекст користувачів</h1>
      <NestedLevel1 />
    </UserContext.Provider>
  );
}

export default App;