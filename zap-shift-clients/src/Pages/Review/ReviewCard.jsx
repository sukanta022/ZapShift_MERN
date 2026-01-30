import React from 'react';

const ReviewCard = ({data}) => {
    const {userName, review, user_photoURL} = data
    return (
        <div className="relative max-w-md mx-auto bg-[#FCE4E2] rounded-2xl p-6 sm:p-8 shadow-md">
      
        {/* Quote icon */}
            <div className="text-6xl text-gray-400 leading-none mb-4">“</div>

            {/* Review text */}
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                {review}
            </p>

            {/* dotted divider */}
            <div className="border-t border-dashed border-gray-400 mb-6"></div>

            {/* Profile */}
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-300">
                <img
                    src={user_photoURL}
                    alt={name}
                    className="w-full h-full object-cover"
                />
                </div>

                <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                        {userName}
                    </h4>
                    <p className="text-gray-500 text-xs sm:text-sm">
                        
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ReviewCard;