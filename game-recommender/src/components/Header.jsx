import React, { useState } from 'react'
import { HiMoon, HiOutlineSearch, HiSun } from "react-icons/hi";

function Header() {
    const [toggle, setToggle] = useState(false)
    return (
        <div className='flex item-center p-6'>
            <h2 className='font-bold text-[23px]'>GameRecommender</h2>
            <div className='flex bg-slate-200 p-2 w-full
            mx-5 rounded-full items-center'>
                <HiOutlineSearch />
                <input 
                type='text' 
                placeholder='Search Games' 
                className='px-2 bg-transparent outline-none' />
            </div>
            <div>
                {toggle ? (
                    <HiMoon className='text-[39px] bg-slate-200 
                    text-black p-1 rounded-full cursor-pointer'
                        onClick={() => setToggle(!toggle)} />
                ) : (
                    <HiSun className='text-[39px] bg-slate-200 
                    text-black p-1 rounded-full cursor-pointer'
                        onClick={() => setToggle(!toggle)}
                    />
                )}
            </div>
        </div>
    )
}

export default Header