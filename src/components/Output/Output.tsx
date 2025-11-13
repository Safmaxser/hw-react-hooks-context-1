export type OutputProps = {
  loading: boolean,
  msgError: string
}

export function Output({ loading, msgError }: OutputProps) {
  return (
    <>
      {(loading || msgError) &&
        <div className="output">
          {loading &&
            <div className="loading">
              ...Loading
            </div>  
          }      
          {msgError &&
            <div className="msg-error">
              {msgError}
            </div>
          } 
        </div>
      }
    </>    
  );
}
