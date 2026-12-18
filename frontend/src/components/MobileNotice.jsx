import React, { useState } from 'react';

/**
 * Displayed when the application is accessed from a mobile phone
 * or a narrow phone-sized viewport (< 768px).
 */
export default function MobileNotice() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="mobile-notice-screen">
      {!imgFailed ? (
        <img
          src="/assets/mobile-unavailable.jpg"
          alt="Currently Not Available on Phones — For the best experience, please visit this website on a larger screen (such as a laptop or desktop)."
          className="mobile-notice-image"
          width={719}
          height={768}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="mobile-notice-fallback">
          <p className="mobile-notice-fallback-title">Currently Not Available on Phones</p>
          <p className="mobile-notice-fallback-sub">
            For the best experience, please visit this website on a larger screen (such as a laptop or desktop).
          </p>
        </div>
      )}
    </div>
  );
}
