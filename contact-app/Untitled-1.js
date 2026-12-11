useEffect(() => {
  if (edit) {
    setForm({
      name: edit.name,
      phoneNo: edit.phoneNo,
      email: edit.email,
      address: edit.address
    });
  }
}, [edit]);