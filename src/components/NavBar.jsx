import React from 'react'
import Logo from "../assets/Link.png"
import Container from './Container'
import Flex from './Flex'
import Button from './Button'
import { NavLink } from "react-router";

const NavBar = () => {
    return (
        <>
            <nav className='absolute top-0 left-0 w-full backdrop-blur-md bg-[ffffff11] text-white py-6.25'>
                <Container>
                    <Flex className='justify-between items-center'>
                        <div>
                            <img src={Logo} alt="" />
                        </div>
                        <ul className='flex gap-5 items-center'>
                            <li className='hover:bg-primary'>
                                <NavLink to="/" end>
                                    Home
                                </NavLink>
                            </li>
                            <li className='hover:bg-primary'>
                                <NavLink to="/about" end>
                                    About Us
                                </NavLink>
                            </li>
                            <li className='hover:bg-primary'>
                                <NavLink to="/schedule" end>
                                    Schedule
                                </NavLink>
                            </li>
                            <li className='hover:bg-primary'>
                                <NavLink to="/blog" end>
                                    Blog
                                </NavLink>
                            </li>
                            <li className='hover:bg-primary'><NavLink to="/pages" end>
                                Pages
                            </NavLink></li>
                            <li className='hover:bg-primary'><NavLink to="/contact" end>
                                Sign Up
                            </NavLink></li>
                        </ul>
                        <Button>Join the Conference</Button>
                    </Flex>
                </Container>
            </nav>
        </>
    )
}

export default NavBar