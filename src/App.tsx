import { useState } from 'react';
import { List, Details } from './components';
import type { UserBriefModel } from './models';
import './App.css';

function App() {
  const [userInfo, setUserInfo] = useState<UserBriefModel | null>(null); 

  return (
    <div className="users__block">
      <List userInfo={userInfo} setUserInfo={setUserInfo} />
      <Details info={userInfo} />
    </div>
  )
}

export default App
