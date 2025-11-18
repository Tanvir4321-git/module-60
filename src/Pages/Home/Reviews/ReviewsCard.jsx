import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const ReviewsCard = ({data}) => {

    const {user_email,user_photoURL,review,userName}=data
    return (
          <div className="max-w-sm  bg-white rounded-xl shadow-md p-6">
      {/* Quote Icon */}
      <FaQuoteLeft className="text-cyan-300 text-3xl mb-3" />

      {/* Quote Text */}
      <p className=" text-sm ">
        {review}
      </p>

      {/* Divider */}
      <div className="border-t border-dashed border-gray-300 my-4"></div>

      {/* Author Info */}
      <div className="flex items-center gap-3">
        {/* Avatar Circle */}
        <div className="w-10  rounded-full bg-teal-900">
            <img src={user_photoURL} alt="" />
        </div>

        <div>
          <h3 className="font-semibold text-gray-900">{userName}</h3>
          <p className="text-xs text-gray-500">{user_email}</p>
        </div>
      </div>
    </div>
    );
};

export default ReviewsCard;