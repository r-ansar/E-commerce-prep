// import React from 'react'
// import { useContext,useState } from 'react'
// import { UserContext } from '../App'
// export default function LoginForm() {
//     const {LogIn}=useContext(UserContext)
//     const [name, setname] = useState("");
//     const [email, setemail] = useState("");

//     const handleSubmit = (e) => {
//         e.preventDefault(); // prevent page refresh
//         LogIn(name,email)
//         setname("")
//         setemail("")
//     };
//   return (
//     <>
//     <form onSubmit={handleSubmit}>
//     <label htmlFor="name">Name:</label><br />
//     <input
//         type="text"
//         id="name"
//         name="name"
//         value={name}
//         onChange={(e) => setname(e.target.value)}
//     /><br />

//     <label htmlFor="email">Email:</label><br />
//     <input
//         type="text"
//         id="email"
//         name="email"
//         value={email}
//         onChange={(e) => setemail(e.target.value)}
//     /><br /><br />

//     <input type="submit" value="Log In" />
//     </form>
//     </>

//   )
// }
