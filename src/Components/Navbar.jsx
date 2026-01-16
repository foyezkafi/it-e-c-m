import React from 'react'
import Container from './Container'
import myImage from '../assets/Logo.png'
import Flex from './Flex'
import { HiMagnifyingGlass } from 'react-icons/hi2'
import { CiHeart } from 'react-icons/ci'
import { MdOutlineShoppingCart } from 'react-icons/md'

const Navbar = () => {
  return (
    <>

    <nav className='border-b border-gray-400'>

        <Container className='py-7'>
            <Flex className='justify-between items-center'>
                <div>
                    <img src={myImage} alt="Logo" />
                </div>
                <ul className='flex gap-12 '>
                    <li className='relative'>
                        <a href="" className='under'>Home</a>
                    </li>
                    <li className='relative'>
                        <a href="" className='under'>Contact</a>
                    </li>
                    <li className='relative'>
                        <a href="" className='under'>About</a>
                    </li>
                    <li className='relative'>
                        <a href="" className='under'>Sign Up</a>
                    </li>
                    
                </ul>
                <Flex className='gap-5 items-center'>
                    <Flex className='py-2 px-4 items-center justify-between w-60.75 h-[38px] bg-[#F5F5F5]  '>
                        <input type="text" placeholder='Search here'/>
                        <HiMagnifyingGlass className='text-[24px]' />
                    </Flex>
                    <CiHeart className='text-[32px]' />
                    <MdOutlineShoppingCart className='text-[32px]' />
                </Flex>
            </Flex>
        </Container>
    </nav>
    </>
  )
}

export default Navbar