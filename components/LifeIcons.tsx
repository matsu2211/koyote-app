

import React from 'react';
import Tooltip from './Tooltip';

interface LifeIconsProps {
  lives: number;
}

const CoyoteIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.03 15.03L8.9 14.97l2.05-2.05-2.05-2.05.06-.06L11 8.91l2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05-.06.06-2.05-2.05-2.05 2.05z" opacity=".3"/>
        <path d="M14.05 12.91L12 10.86l-2.05 2.05-.06-.06 2.05-2.05-2.05-2.05.06-.06 2.05 2.05 2.05-2.05.06.06-2.05 2.05 2.05 2.05zm-3.11-4L8.9 11.03l2.05 2.05.06.06L13.06 11l-2.05-2.05zM12 20c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.05-5.03l2.05-2.05 2.05 2.05.06-.06-2.05-2.05 2.05-2.05-.06-.06-2.05 2.05-2.05-2.05-.06.06 2.05 2.05-2.05 2.05z"/>
        <path d="M11.03 8.9l-2.05 2.05.06.06 2.05-2.05zm2.03 4.12l2.05-2.05-.06-.06-2.05 2.05z M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
    </svg>
);


const LifeIcons: React.FC<LifeIconsProps> = ({ lives }) => {
  return (
    <Tooltip text={`残りライフ: ${lives}`} position="right">
        <div className="flex items-center space-x-1 cursor-help">
        {Array.from({ length: 3 }).map((_, index) => (
            <CoyoteIcon 
                key={index}
                className={`w-5 h-5 ${index < lives ? 'text-red-500' : 'text-stone-300'}`}
            />
        ))}
        </div>
    </Tooltip>
  );
};

export default LifeIcons;