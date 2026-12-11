import React, { useEffect, useState } from 'react'
import HomePage from './Pages/HomePage'

export default function App() {

  const [transaction, settransaction] = useState(() => {

    const data = localStorage.getItem("transaction")

    return  JSON.parse(data) ?? []
  });

  const [edit, setedit] = useState(null)

  console.log(transaction)

  useEffect(() => {
    
    localStorage.setItem("transaction", JSON.stringify(transaction))
  
  }, [transaction])
  
  
  
  return (
    <div>
      <HomePage transaction={transaction} settransaction={settransaction} edit={edit} setedit={setedit} />
    </div>
  )
}
