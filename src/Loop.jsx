// import { useState } from "react";

// function MapFunction() {
//   const [obj, setObj] = useState([
//     { id: 102, name: "Romin" },
//     { id: 103, name: "Diya" },
//     { id: 104, name: "Het" },
//   ]);
//   const [search, setSearch] = useState(obj);

//   const filterData =obj.filter((ele) => 
//     ele.name.toLowerCase()=== search.toLowerCase()
//     );

//   return (
//     <>
//       <h1>Map Function</h1>

//     <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
//       <table border={1}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//           </tr>
//         </thead>

//         <tbody>
//             {filterData.length > 0 ? (
//               filterData.map((ele) => {
//                 return (
//                   <tr key={ele.id}>
//                     <td>{ele.id}</td>
//                     <td>{ele.name}</td>
//                   </tr>
//                 );
//               })
//             ) : (
//               <tr>
//                 <td colSpan="2">No results found</td>
//               </tr>
//             )}
//           {obj.map((ele) => {
//             return (
//               <tr key={ele.id}>
//                 <td>{ele.id}</td>
//                 <td>{ele.name}</td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>
//     </>
//   );
// }

// export default MapFunction;
// // function Loop() {
// //     const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];
// //     return(
// //         <>
// //             <h1>Fruits List</h1>
// //             <ul>
// //                     {fruits.map((element,index)=>(
// //                         <li>{index}
// //                         {element}</li>
// //                     ))}
// //             </ul>
// //         </>
// //     );
// // }
// export default Loop