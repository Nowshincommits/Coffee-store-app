import React, { use } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";
import { data } from "react-router";

const SignUp = () => {
  // to access the user
  // 56-5-2 : destructering createuser from AuthProvide
  // we can also destructure the object, userInfo if needed
  const { createUser } = use(AuthContext);
  console.log(createUser);

  const handleSignUp = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    // 56-5-3
    //  building an object from the entries
    // The rest entries as userProfile
    const { email, password, ...restFormData } = Object.fromEntries(formData.entries());
    // 56-5-4

    console.log(email, password);
    // 56-5-3

    //  create user in the firebase
    createUser(email, password)
      .then((result) => {
        console.log(result.user);

        //  56-5-4
        const userProfile = {
          email,
          ...restFormData,
          creationTime : result.user.metadata?.creationTime,
          lastSignInTime : result.user.metadata?.lastSignInTime,
        };
        // save profile info in the database
        // when user is successfully created in firebase

      //  57-5-1 :using axios
      axios.post("http://localhost:3000/users",userProfile)
      .then(data=>{
        if(data.data.insertedId){
          console.log("data added to the database")
        }
        // console.log(data.data)
      })
      //  57-5-1 :using axios


      // using fetch
        // since we are posting , any url will work
      //   fetch("localhost:3000//users", {
      //     method: "POST",
      //     headers: {
      //       "content-type": "application/json",
      //     },
      //     body: JSON.stringify(userProfile),
      //   })
      //     .then((res) => res.json())
      //     .then((data) => {
      //       // console.log('After profile save', data)
      //       if (data.insertedId) {
      //         Swal.fire({
      //           position: "top-end",
      //           icon: "success",
      //           title: "Your account is created successfully",
      //           showConfirmButton: false,
      //           timer: 1500,
      //         });
      //       }
      //     });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card bg-base-100 mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Sign Up now!</h1>
        <form onSubmit={handleSignUp} className="fieldset">
          <label className="label">Name</label>
          <input type="text" name="name" className="input" placeholder="Name" />
          <label className="label">Address</label>
          <input
            type="text"
            name="address"
            className="input"
            placeholder="Address"
          />
          <label className="label">Phone</label>
          <input
            type="text"
            name="phone"
            className="input"
            placeholder="Phone Number"
          />
          <label className="label">Photo</label>
          <input
            type="text"
            name="photo"
            className="input"
            placeholder="Photo URL"
          />
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="Email"
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            placeholder="Password"
          />
          <div>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
