// Nested Routing
// import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
// function Layout(){
//   return(
//     <div>
//     <nav>
//       <Link to="/">Home</Link>
//       <Link to="/About">About</Link>
//       <Link to="/Contact">Contact</Link>
//     </nav>
//     <Outlet />
//     </div>
//   )
// }
// function Home(){
//   return(
//     <h2>This is home</h2>
//   )
// }
// function About(){
//   return(
//     <h2>This is About</h2>
//   )
// }
// function Contact(){
//   return(
//     <h2>This is Contact</h2>
//   )
// }
// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           <Route index element={<Home />} />
//           <Route path="About" element={<About />} />
//           <Route path="Contact" element={<Contact />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }
// export {App}


// Dynamic Routing 
// import { useParams } from "react-router-dom";

// function User() {
//   const { id } = useParams(); // grab dynamic param
//   return <h2>User Profile of ID: {id}</h2>;
// }

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/user/:id" element={<User />} />
//       </Routes>
//     </Router>
//   );
// }


// Protected Routing

// import { Navigate } from "react-router-dom";

// function ProtectedRoute({ children, isAuth }) {
//   if (!isAuth) {
//     return <Navigate to="/login" replace />; // redirect if not logged in
//   }
//   return children;
// }

// function SecretPage() {
//   return <h2>Top Secret 🔒</h2>;
// }

// export default function App() {
  // const isLoggedIn = false; // change to true to allow access

//   return (
//     <Router>
//       <Routes>
//         <Route path="/login" element={<h2>Login Page</h2>} />
//         <Route
//           path="/secret"
//           element={
//             <ProtectedRoute isAuth={isLoggedIn}>
//               <SecretPage />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }
