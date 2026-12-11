import React, { useEffect, useState } from "react";
import ContactCard from "./components/ContactAppHead";
import ContactList from "./components/ContactList";
import ContactForm from "./components/ContactForm";
import ContactAppHead from "./components/ContactAppHead";

export default function App() {

  const [contact, setcontact] = useState(() => {
    const data = localStorage.getItem("contactInfo")

    return JSON.parse(data) ?? []
  })

  const [edit, setedit] = useState(null)

  const [search, setsearch] = useState('')

  console.log(search)

  console.log(edit)

  console.log(contact)

  useEffect(() => {
    localStorage.setItem("contactInfo", JSON.stringify(contact))
  },[contact])

  return (
    <div>
      <div className="m-10">
        <ContactAppHead contact={contact} setcontact={setcontact} search={search} setsearch={setsearch} />
      </div>
      <div className="flex">
        <ContactForm contact={contact} setcontact={setcontact} setedit={setedit} edit={edit} />
        <ContactList contact={contact} setcontact={setcontact} edit={edit} setedit={setedit} search={search} setsearch={setsearch}/>
      </div>
    </div>
  );
}
