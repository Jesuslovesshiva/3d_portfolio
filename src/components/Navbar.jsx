import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { styles } from '../styles';
import { navLinks } from '../constants';
import { logo, menu, close, } from '../assets';
import { useLanguage } from '../contexts/LanguageContext.jsx';
import { translations } from '../utils/translations';

const Navbar = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);

  const translatedNavLinks = [
    { id: "about", title: t.nav.about },
    { id: "work", title: t.nav.work },
    { id: "projects", title: t.nav.projects },
    { id: "contact", title: t.nav.contact }
  ];
 
  return (
    <nav 
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 bg-primary`}
    >
    <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
    <Link
      to="/"
      className="flex items-center gap-2"
      onClick={() => {
        setActive("");
        window.scrollTo(0, 0)
      }}>
        <img src={logo} alt="logo" className='w-16 h-16 object-contain' />
        <p className='text-white text-[18px] font-bold cursor-pointer flex'>
        Daniel Leitner &nbsp;
        <span className='sm:block hidden'>| JS Mastery</span>
        </p>
      </Link>
      <ul className='list-none hidden sm:flex flex-row gap-10'>
        {translatedNavLinks.map((link) => (
          <li
            key={link.id}
            className={`${
              active === link.title
              ? "text-white"
              : "text-secondary"
            } hover:text-white text-[18px] font-medium cursor-pointer `}
            onClick={() => setActive(link.title)}
          >
            <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
      </ul>

      <div className='sm:hidden flex flex-1 justify-end items-center'> 
            <img 
            src={toggle ? close : menu}
            alt="menu"
            className='w-[28px] h-[28px] object-contain cursor-pointer'
            onClick={() => setToggle(!toggle)}
            />

            <div className={`${!toggle ? 'hidden' : 'flex'} p-6 bg-gradient-to-r from-teal-800 to-black-100 absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}>

            <ul className='list-none flex justify-end items-start flex-col gap-4'>
        {translatedNavLinks.map((link) => (
          <li
            key={link.id}
            className={`${
              active === link.title
              ? "text-white"
              : "text-secondary"
            } font-poppins font-medium cursor-pointer text-[16px]`}
            onClick={() => {
              setToggle(!toggle);
              setActive(link.title);
            }}
          >
            <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
      </ul>
            </div>
      </div>
    </div> 
    </nav>
  )
}

export default Navbar