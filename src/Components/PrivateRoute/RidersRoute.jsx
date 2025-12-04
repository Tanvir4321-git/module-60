import React from 'react';
import useContextHook from '../CutomHooks/useContextHook';
import useRole from '../CutomHooks/useRole';

const RidersRoute = ({children}) => {
    const {loading}=useContextHook()
const {role,roleLoading}=useRole()

  if (loading || roleLoading) {
        return <p>loading....</p>
    }

if(role !== 'rider'){
    return <p>FOrbiden your area a thief</p>
}

    return children
};

export default RidersRoute;