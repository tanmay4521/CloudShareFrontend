import { SignedIn, UserButton } from '@clerk/clerk-react';
import { Menu, Share2, X } from 'lucide-react';
import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom';
import SideMenu from './SideMenu';
import CreditsDisplay from './CreditsDisplay';
import { UserCreditsContext } from '../context/UserCreditsContext';

function Navbar({ activeMenu }) {
  const [openSideMenu, setOpenSideMenu] = useState(false);
  const { credits } = useContext(UserCreditsContext); // ✅ read only

  return (
    <div className="flex items-center justify-between bg-white border-b px-4 py-4 sticky top-0 z-30">
      <div className="flex items-center gap-5">
        <button
          onClick={() => setOpenSideMenu(!openSideMenu)}
          className="lg:hidden p-1 rounded hover:bg-gray-100"
        >
          {openSideMenu ? <X /> : <Menu />}
        </button>

        <div className="flex items-center gap-2">
          <Share2 className="text-blue-600" />
          <span className="text-lg font-medium">Cloud Share</span>
        </div>
      </div>

      <SignedIn>
        <div className="flex items-center gap-4">
          <Link to="/subscriptions">
            <CreditsDisplay credits={credits} />
          </Link>
          <UserButton />
        </div>
      </SignedIn>

      {openSideMenu && (
        <div className="fixed top-[73px] left-0 right-0 bg-white border-b lg:hidden">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </div>
  );
}

export default Navbar;
