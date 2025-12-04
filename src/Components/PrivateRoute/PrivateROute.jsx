import React from 'react';
import useContextHook from '../CutomHooks/useContextHook';
import { Navigate, useLocation } from 'react-router';

const PrivateROute = ({ children }) => {

    const { user, loading } = useContextHook()
    const location = useLocation()

    if (loading) {
        return <p>loading....</p>
    }

    if (user && user.email) {
        return children
    }

    return <Navigate state={location.pathname} to='/login'></Navigate>
};

export default PrivateROute;