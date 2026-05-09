// 57-5-2
import { useQuery } from "@tanstack/react-query";
import { FirebaseError } from "firebase/app";
import React from "react";
import Swal from "sweetalert2";

const Users2 = () => {
  // 57-5-3
  // what is sent is stored as data
  // name is given as data
  const {isPending,isError,data: users}= useQuery({
    // min 2 things here in the object
    queryKey:['users'],
    // query function
    queryFn: async ()=>{
      // waiting to fetch user data
      const res = await fetch('http://localhost:3000/users');
      return res.json();
    }
  })
  // 57-5-3


  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/users/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("After delete", data);
            if (data.deletedCount) {
              //   const remainingUsers = users.filter(user=>user._id!==id);
              //   setUsers(remainingUsers);
              // TODO: delete user from firebase using manage
              Swal.fire({
                title: "Deleted!",
                text: "User has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };

  // deals with the error of using user without ?
  if(isPending){
    return <span className="loading loading-spinner text-primary"></span>
  }
  if(isError){
    return <p>{error.message}</p>
  }
  return (
    <div>
      {/* <h2 className="text-3xl">Users: {users.length}</h2> */}
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}
            {users.map((user, index) => (
              <tr key={user._id}>
                <th>{index + 1}</th>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={user.photo}
                          alt="Avatar Tailwind CSS Component"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.name}</div>
                      <div className="text-sm opacity-50">{user.address}</div>
                    </div>
                  </div>
                </td>
                <td>{user.phone}</td>
                <td>{user.email}</td>
                <th>
                  <button className="btn btn-xs">V</button>
                  <button className="btn btn-xs">E</button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="btn btn-xs"
                  >
                    X
                  </button>
                </th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users2;
