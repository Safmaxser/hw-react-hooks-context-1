import { useState, useEffect } from 'react';
import type { MouseEventHandler, Dispatch, SetStateAction } from 'react';
import { Output } from '..';
import type { UserBriefModel } from '../../models';

const usersUrl = import.meta.env.VITE_USERS_URL;

export type ListProps = {
  userInfo: UserBriefModel | null,
  setUserInfo: Dispatch<SetStateAction<UserBriefModel | null>>
}

export function List({ userInfo, setUserInfo }: ListProps) {
  const [usersList, setUsersList] = useState<UserBriefModel[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [msgError, setMsgError] = useState<string>('');

  const loadUsersList: () => void = async () => {
    const baseMsgError = 'Сбой при запросе списка персон!\n';
    try {
      setLoading(true);
      const response = await fetch(`${usersUrl}/users.json`);
      if (!response.ok) {
        throw new Error(`${baseMsgError} Ошибка HTTP: ${response.status}`);
      }
      const result: UserBriefModel[] = await response.json();
      setUsersList(result);      
    } catch (error) {
      if (error instanceof Error) {
        setMsgError(error.message);
      } else {
        setMsgError(`${baseMsgError} Неизвестная ошибка! (${error})`);
      }  
    } finally {
      setLoading(false);
    }
  };  

  useEffect(() => {
    loadUsersList();
  }, []);

  useEffect(() => {
    if (msgError.length > 0) {
      const timerId = setTimeout(() => {
        setMsgError('');
      }, 3000);
      return () => {
        clearTimeout(timerId);
      };
    }  
  }, [msgError]);

  const onSelectUser: MouseEventHandler<HTMLButtonElement> = (event) => {  
    const elementButton = event.target as HTMLButtonElement;
    if (!elementButton.dataset.id) {
      return;
    }  
    const numID: number = Number(elementButton.dataset.id); 
    if (!Number.isFinite(numID)) {
      return;
    }
    setUserInfo({
      id: numID,
      name: elementButton.textContent
    }); 
  } 

  return (
    <>
      <Output loading={loading} msgError={msgError} />
      <ul className="users__list">
        {usersList.map(userItem => (
          <li key={userItem.id}>
            <button className={userInfo?.id === userItem.id ? "selected" : ""} data-id={userItem.id} onClick={onSelectUser}>
              {userItem.name}
            </button>  
          </li>          
        ))}
      </ul>
    </>    
  );
}
