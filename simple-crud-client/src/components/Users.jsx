import React, { use, useState } from 'react';
import { data, Link } from 'react-router';

const Users = ({usersPromise}) => {

  const initialUsers = use(usersPromise);
  // console.log(initialUsers);

  const [users, setUsers] = useState(initialUsers);




  const handleAddUser = e =>{
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const newUser = {name, email};
    console.log(newUser);


    // create user in the db
    fetch('http://localhost:3000/users', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(newUser)
    })
    .then(res => res.json())
    .then(data =>{
      console.log('Data after creating user in the db', data);
      if(data.insertedId){
         alert('User added successfully.')
         newUser._id = data.insertedId;
         const newsUsers = [...users, newUser];
         setUsers(newsUsers);
         e.target.reset();
      }
    })
  }
   
  const handleUserDelete = (id) =>{
    console.log('delete this user', id);
    fetch(`http://localhost:3000/users/${id}`, {
      method: 'DELETE'
    })
    .then(res => res.json())
    .then(data =>{
      if(data.deletedCount){
        const remainingUsers = users.filter(user => user._id !== id);
        setUsers(remainingUsers);
        console.log('After delete', data);
      }
      
    })
  }

  return (
    <div>
      {/* add user */}
      <div>
        <h4>Users: {users.length}</h4>
           <form onSubmit={handleAddUser}>
                <input type="text" name='name'/>
                <br />
                <input type="email" name='email'/>
                <br />
                <input type="submit" value="Add User"/>
           </form>
      </div>

      {/* view users */}
      <div>
           {
            users.map(user => <p key={user._id}>{user.name} : {user.email}
            <Link to={`/users/${user._id}`}>Details</Link>
            <Link to={`/update/${user._id}`}>Edit</Link>
            <button onClick={() =>handleUserDelete(user._id)}>X</button>
            </p>)
           }
      </div>
    </div>
  );
};

export default Users;