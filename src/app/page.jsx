import { cacheTag } from "next/cache";
import { getAllUser } from "../services/userService";
import { Suspense } from "react";

("use cache");
cacheTag("user");

// const Home = async () => {
//   return (
//     <>
//       <h2>All User List: </h2>
//       <Suspense fallback={<div>Sarin no sleeping....</div>}>
//         <UserList/>
//       </Suspense>
//     </>
//   );
// };

// export default Home;

// const UserList = async () => {
//   const data = await getAllUser();
//   return (
//     <>
//       <div className="p-10 grid grid-cols-4 gap-10">
//         {
//           data.map(user => (
//             <div key={user.id} className="p-5 border rounded-lg shadow-lg space-x-4">
//               <p>{user.id}</p>
//               <p>{user.name}</p>
//               <p>{user.birthdate}</p>
//               <p>sdfdsdfffffffff</p>
//             </div>
//           ))
//         }
//       </div>
//     </>
//   )
// }

const Home = async () => {

  const data = await getAllUser();

  return (
    <>
      <h2>All User List: </h2>
      <div className="p-10 grid grid-cols-4 gap-10">
        {data.map((user) => (
          <div
            key={user.id}
            className="p-5 border rounded-lg shadow-lg space-x-4"
          >
            <p>{user.id}</p>
            <p>{user.name}</p>
            <p>{user.birthdate}</p>
            <p>sdfdsdfffffffff</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
