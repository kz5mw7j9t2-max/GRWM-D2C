import React from 'react';
import './AnnouncementBar.css';

export default function AnnouncementBar() {
  return (
    <div className="r-announcement-bar" role="region" aria-label="Announcement">
      <div className="announcement-bar__inner">
        <div className="announcement-bar__slide">
          <p>
            CHRISTMAS SALE
            <br />
            UP TO 54% OFF + FREE GIFTS
          </p>
        </div>
      </div>
    </div>
  );
}
