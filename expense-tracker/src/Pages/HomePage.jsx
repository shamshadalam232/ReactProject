import React from "react";
import Header from "../Component/Header";
import BalanceManage from "../Component/BalanceManage";
import Form from "../Component/Form";
import TransactionTale from "../Component/TransactionTale";
// import Summary from '../Component/Summary'

export default function HomePage({transaction, settransaction, edit , setedit}) {
  return (
    <div className="bg-linear-to-r from-pink-100 via-pink-100 to-blue-100 min-h-screen w-full">
      <Header />
      <div className="flex max-w-7xl mx-auto gap-6 p-6">
        <div className="w-3/5">
          <BalanceManage transaction={transaction}/>
          <TransactionTale transaction={transaction} setedit={setedit} settransaction={settransaction} />
        </div>
        <div className="w-2/5">
          <Form settransaction={settransaction} edit={edit} setedit={setedit} />
        </div>
      </div>
    </div>
  );
}
