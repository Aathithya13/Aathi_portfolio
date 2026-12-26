import React, { useState } from 'react';

// Shows the image from public/images/<file>. Until that file exists, shows the fallback.
const ImageSlot = ({ file, alt, className = '', fallback }) => {
  const [missing, setMissing] = useState(false);

  return (
    <div className={`overflow-hidden ${className}`}>
      {missing ? (
        fallback
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}images/${file}`}
          alt={alt}
          onError={() => setMissing(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
};

export default ImageSlot;
