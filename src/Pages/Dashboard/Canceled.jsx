import React from 'react';
import { Link } from 'react-router';

const Canceled = () => {
    return (
        <div>
            Your Payment is cancelled . Please Try again
            <Link to='/dashboard/myParcel' className='btn btn-secondary'> Try again </Link>
        </div>
    );
};

export default Canceled;