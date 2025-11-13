import { useState, useEffect, useCallback } from 'react';
import type { ReactEventHandler } from 'react';
import { Output } from '..';
import type { UserBriefModel, UserModel } from '../../models';

const usersUrl = import.meta.env.VITE_USERS_URL;

export type DetailsProps = {
  info: UserBriefModel | null,
}

export function Details({ info }: DetailsProps) {
  const [userItem, setUserItem] = useState<UserModel | null>(null);
  const [loadingImg, setLoadingImg] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [msgError, setMsgError] = useState<string>('');

  const loadUser = useCallback(async () => {
    const baseMsgError = 'Сбой при запросе данных персоны!\n';
    try {
      setLoading(true);
      setLoadingImg(true);
      const response = await fetch(`${usersUrl}/${info?.id}.json`);
      if (!response.ok) {
        throw new Error(`${baseMsgError} Ошибка HTTP: ${response.status}`);
      }
      const result: UserModel = await response.json();
      setUserItem(result);   
    } catch (error) {
      if (error instanceof Error) {
        setMsgError(error.message);
      } else {
        setMsgError(`${baseMsgError} Неизвестная ошибка! (${error})`);
      }    
    } finally {
      setLoading(false);
    }
  }, [info?.id]);

  useEffect(() => {
    if (info?.id) {
      loadUser();
    }
  }, [info?.id, loadUser]);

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

  const onImageLoad: ReactEventHandler<HTMLImageElement> = () => {
    setLoadingImg(false);
  }

  return (
    <>
      <Output loading={loading} msgError={msgError} />
      {userItem && 
        <div className="users__item" key={userItem.id}>
          {loadingImg && 
            <div className="loading-img"></div>               
          }
          <img className={loadingImg ? "hidden" : ""} src={userItem.avatar} onLoad={onImageLoad} alt="" />         
          <div>
            {userItem.name}
          </div> 
          <div>
            {`City: ${userItem.details.city}`}
          </div> 
          <div>
            {`Company: ${userItem.details.company}`}
          </div> 
          <div>
            {`Position: ${userItem.details.position}`}
          </div> 
        </div>
      }   
    </>     
  );
}
