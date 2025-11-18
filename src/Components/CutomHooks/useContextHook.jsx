import React, { use } from 'react';
import { Authcontext } from '../Context/Authcontext';

const useContextHook = () => {
    const authInfo=use(Authcontext)
    return authInfo
};

export default useContextHook;