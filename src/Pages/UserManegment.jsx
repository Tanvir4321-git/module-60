import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxiosHook from '../Components/CutomHooks/useAxiosHook';
import { FaUserShield } from "react-icons/fa";
import { HiUserRemove } from "react-icons/hi";
import Swal from 'sweetalert2';
import { useState } from 'react';

const UserManegment = () => {
  const [search,setSearch]=useState('')

  const axioshook = useAxiosHook()

  const { data: users = [], refetch } = useQuery({
    queryKey: ['users',search],
    queryFn: async () => {
      const res = await axioshook.get(`/users?search=${search}`)
      return res.data
    }
  })

  const handlmakeAdmin = user => {


    Swal.fire({
      title: "Are you want to go ahead?",
      text: `you are gonna to be admin!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "ok!"
    }).then((result) => {
    

        const userinfo = {
          role: 'admin'
        }
        axioshook.patch(`/users/${user._id}`, userinfo)
          .then((res) => {
            console.log(res.data)
            refetch()

               Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Confirm",
              showConfirmButton: false,
              timer: 1500
            })

          })
          .catch(error=>{
            console.log("Admin Access Failed:", error?.response?.data?.message);
          })


      
    })


  }
  const handlRemoveeusers = user => {


 Swal.fire({
      title: "Are you want to go ahead?",
      text: `you are gonna to be user!`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "ok!"
    }).then((result) => {
    

       const userinfo = {
      role: 'user'
    }
    axioshook.patch(`/users/${user._id}`, userinfo)
      .then(() => {
        refetch()

    

               Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Confirm",
              showConfirmButton: false,
              timer: 1500
            })

          })


      
    })





   
  }

  return (
    <div >
      <h1 className='font-bold text-2xl'> Manage Users {users.length}</h1>
      <label className="input">
 
  <input onChange={(e)=>setSearch(e.target.value)} type="search" required placeholder="Search" />
</label>

      <div className="overflow-x-auto">
        <table className="table ">
          {/* head */}
          <thead>
            <tr>
              <th>
                No
              </th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Admin Action</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}

            {
              users.map((user, i) => <tr key={user._id}>
                <td>
                  {i + 1}
                </td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="mask mask-squircle h-12 w-12">
                        <img
                          src={user.photoURL}
                          alt="Avatar Tailwind CSS Component" />
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{user.displayName}</div>

                    </div>
                  </div>
                </td>
                <td>
                  <div className="text-sm ">{user.email}</div>
                </td>
                <td>
                  <div className="text-sm ">{user.role}</div>
                </td>
                <td>
                  {
                    user.role === 'admin' ? <button className='btn bg-red-600' onClick={() => handlRemoveeusers(user)}><HiUserRemove size={25} /></button> : <button onClick={() => handlmakeAdmin(user)} className='mr-4 btn bg-green-600'><FaUserShield size={25} /></button>
                  }
                </td>
                <th>
                  <button className="btn btn-ghost btn-xs">details</button>
                </th>
              </tr>)
            }



          </tbody>

        </table>
      </div>


    </div>
  );
};

export default UserManegment;