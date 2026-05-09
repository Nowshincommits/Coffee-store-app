// 56-5-1
import React, { use } from "react";
import { AuthContext } from "../Contexts/AuthContext";
import axios from "axios";
import { data } from "react-router";

const SignIn = () => {
  const { signInUser } = use(AuthContext);

  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log(email, password);

    // sending to firebase sign in
    // signinUser from Auth Provider
    signInUser(email, password)
      .then((result) => {
        console.log(result.user);


      // patch :axios
      // .then(res=>res.json()) : no need , done automatically
      

        //   update last sign in to the database
        // we cannot update using id in this case because for sign in we dont know the id.
        // no id here
        // we can use email
        const signInInfo = {
          email,

          // updating this
          // optional chaining when multiple things present
          lastSignInTime: result.user?.metadata?.lastSignInTime,
        };
      //   fetch('http://localhost:3000/users',{
      //       method: 'PATCH',
      //       headers: {
      //           'content-type' : 'application/json'
      //       },
      //       body: JSON.stringify(signInInfo)
      //   })
      //   .then(res=>res.json())
      //   .then(data=>{
      //       console.log('After Update Patch',data)
      //   })
      // })
      // .catch((error) => {
      //   console.log(error);
      axios.patch("http://localhost:3000/users",signInInfo)
      .then(data=>[
        console.log(data.data)
      ])
      });
  };
  return (
    <div className="card bg-base-100 mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-5xl font-bold">Sign In now!</h1>
        <form onSubmit={handleSignIn} className="fieldset">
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
          <button className="btn btn-neutral mt-4">Sign In</button>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
