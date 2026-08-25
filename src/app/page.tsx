'use client'

import { useEffect, useState } from 'react'

interface IUser {
  id: string,
  nome: string,
  created_at: string
}

export default function Home() {

  const [apiResult, setApiResult] = useState<IUser[]>([])

  useEffect(() => {
    const fetchApi = async () => {
      const apiResult = await fetch('http://localhost:5000/alunos');
      const response = await apiResult.json();

      // console.log(response.data.data)

      setApiResult(response.data.data)
    }

    fetchApi();

  }, [])

  return (
    <>
      <div className="main">
        <div> FRONTEND FUNCIONANDO </div>
        
        <div>
          {
            apiResult.map((user: IUser) => {
              
              return (
              <div key={user.id}>
                <p>{user.id}</p>
                <p>{user.nome}</p>
                <p>{user.created_at}</p>
              </div>
              )
            })
          }
        </div>
      </div>
    </>
  )
}