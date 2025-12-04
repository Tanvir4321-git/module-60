import React from 'react';
import useRole from '../../../Components/CutomHooks/useRole';
import DashboardAdmin from './DashboardAdmin';
import DashboardRider from './DashboardRider';
import DashboardUser from './DashboardUser';

const DashboardHome = () => {
    const {roleLoading,role}=useRole()

    if(roleLoading){
        return <p>Loading......</p>
    }
    if(role==='admin'){
        return <DashboardAdmin></DashboardAdmin>
    }
    else if(role==='rider'){
        return <DashboardRider></DashboardRider>
    }
    else if(role==='user'){
        return <DashboardUser></DashboardUser>
    }



};

export default DashboardHome;