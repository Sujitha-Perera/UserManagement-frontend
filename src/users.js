import { useEffect, useState } from "react";
import UserForm from "./user-form";
import UserTable from "./user-table";
import axios from "axios";



export default function Users () {

  const [users,setUser]=useState([]);
  const[submitted,setSubmitted]=useState(false);
  const [isEdit,setEdit]=useState(false);
  const[selectedUser,setSelecteduser]=useState([])

  useEffect(()=>{
    getUsers();

  },[]);

// get user
  const getUsers=()=>{
    axios.get('http://localhost:3001/api/users')
      .then(response =>{
        setUser(response.data?.response || []);
      })
      .catch(error => {
        console.log("Axios Error:",error)
      })
  }
  // add user
  const addUser=(data)=>{

    setSubmitted(true);

    const payload={
      id: data.id,
      name:data.name
    }
    axios.post('http://localhost:3001/api/createuser',payload)
    .then(response =>{
        getUsers();
        setSubmitted(false);
        isEdit(false);
      })
      .catch(error => {
        console.log("Axios Error:",error)
      })
  }
  // update user

  const updateUser=(data)=>{

    setSubmitted(true);

    const payload={
      id: data.id,
      name:data.name
    }
    axios.put('http://localhost:3001/api/updateuser',payload)
          .then(response =>{
              getUsers();
              setSubmitted(false);
              isEdit(false);
            })
            .catch(error => {
              console.log("Axios Error:",error)
            })
    }

  const deleteUser=(data)=>{
       


    axios.delete('http://localhost:3001/api/deleteuser',{ data: { id: data.id } })
          .then(response =>{
              getUsers();
              setSubmitted(false);
              isEdit(false);
            })
            .catch(error => {
              console.log("Axios Error:",error)
            })
  }

  return (
    <>
    <UserForm 
      addUser={addUser}
      updateUser={updateUser}
      deleteUser={deleteUser}
      data={selectedUser}
      isEdit={isEdit}
    />
    <UserTable 
      rows={users}
      selectedUser={data=>{
        setSelecteduser(data);
        setEdit(true);
      }}
      deleteUser={ data => window.confirm('Are you Sure?') && deleteUser(data)}
    />
    </>
  )
}
