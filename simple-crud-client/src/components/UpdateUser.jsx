import React from 'react';
import { data, useLoaderData } from 'react-router';

const UpdateUser = () => {
  const user = useLoaderData();
  // console.log(user);
  const handleUpdateUser = e =>{
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const updatedUser = {name, email}
    console.log(updatedUser);


    //Update user info in the db
    fetch(`http://localhost:3000/users/${user._id}`,{
      method: 'PUT',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(updatedUser)
    })
    .then(res=>res.json())
    .then(data => {
        if(data.modifiedCount){
            console.log('Update Done', data);
        }
      })
  }
  return (
    <div>
         <form onSubmit={handleUpdateUser}>
          <input type="text" name="name" defaultValue={user.name}/>
          <br />
          <input type="email" name="email" defaultValue={user.email}/>
          <input type="submit" value="Update User"/>
         </form>
    </div>
  );
};

export default UpdateUser;