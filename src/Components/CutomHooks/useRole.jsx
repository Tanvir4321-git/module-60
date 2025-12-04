import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useContextHook from './useContextHook';
import useAxiosHook from './useAxiosHook';


const useRole = () => {
    const {user,loading}=useContextHook()
    const axioshook=useAxiosHook()

 const {data:role='user',isLoading:roleLoading}=useQuery({
   enabled:!loading && !!user?.email,
    queryKey:['user-role',user?.email],
    queryFn:async()=>{
        const res=await axioshook.get(`/users/${user.email}/role`)
        console.log(res.data)
        return res.data?.role
    }
 })




    return (
       {roleLoading,role}
    );
};

export default useRole;