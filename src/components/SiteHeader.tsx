'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function SiteHeader() {
  const pathname = usePathname();
  const isNearby = pathname === '/';
  const isManage = pathname.startsWith('/manage');

  return (
    <div className="app-header">
      <h1 className="app-title">Location Tracker</h1>
      <div className="nav-tabs">
        <Link className={`nav-tab ${isNearby ? 'active' : ''}`} href="/">
          Nearby Locations
        </Link>
        <Link className={`nav-tab ${isManage ? 'active' : ''}`} href="/manage">
          Manage Locations
        </Link>
      </div>
    </div>
  );
}

export default SiteHeader;
