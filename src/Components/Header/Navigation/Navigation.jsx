import Button from '@mui/material/Button'
import { RiMenu2Fill } from 'react-icons/ri';
import { LiaAngleDownSolid } from 'react-icons/lia';
import { Link } from 'react-router-dom';
import { GoRocket } from 'react-icons/go';
import NavigationPanel from './NavigationPanel';
import { useState } from 'react';
import '../Navigation/style.css';
import flex from '../../../images/flex.png';

const Navigation = () =>{

    const [isOpenCatPanel, setIsOpenCatPanel] = useState(false);
    const openCategororyPanel = () => {
        setIsOpenCatPanel(true);
    }

    return(
        <>
            <nav className="py-2 bg-white">
                <div className="container flex items-center justify-end gap-8">
                    <div className="col_1 w-[20%]">
                        <Button className="!text-black gap-2 w-full " onClick={openCategororyPanel}>
                            <RiMenu2Fill className="text-[18px]"/>
                            Shop By Categories
                            <LiaAngleDownSolid className='text-[12px] font-bold ml-auto cursor-pointer'/>
                        </Button>
                    </div>

                    <div className="col_2 w-[62%]">
                        <ul className="flex items-center gap-3 nav">
                            <li className="list-none">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Home</Button>
                                </Link>
                            </li>
                            <li className="list-none relative">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Fashion</Button>
                                </Link>
                                <div className="submenu absolute top-[120%] left-[0%]  h-[170px !importent] bg-white shadow-mb opacity-0 transition-all rounded-b-md">
                                    <div className="list flex">
                                        <div className="div1 min-w-[170px]">
                                            <ul>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)]  w-full !text-left !justify-start !rounded-none'>Men</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Jeans & Shirts</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Jackets & Coats</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Suits & Blazers</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>T-Shirts & Polos</Button>
                                                    </Link>
                                                </li>
                                            </ul>
                                    </div>

                                    <div className="div2 min-w-[170px]">
                                            <ul>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none font-bold Button'>Women</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Tops & T-Shirts</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Kurtis & Kurtas</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Skirts & Shorts</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Jumpsuits & Rompers</Button>
                                                    </Link>
                                                </li>
                                            </ul>
                                    </div>

                                    <div className="div3 min-w-[170px]">
                                        <ul>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Child</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Tops & T-Shirts</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Kurtis & Kurtas</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Skirts & Shorts</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Jumpsuits & Rompers</Button>
                                                    </Link>
                                                </li>
                                        </ul>
                                    </div>
                                    </div>

                                    <div className="flexImg">
                                        <img src={flex} alt="image" className='rounded-b-md'/>
                                    </div>
                                    
                                </div>
                            </li>
                            <li className="list-none relative">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Electronic</Button>
                                </Link>
                                <div className="submenu absolute top-[120%] left-[0%]  h-[170px !importent] bg-white shadow-mb opacity-0 transition-all rounded-b-md">
                                    <div className="div2 min-w-[170px]">
                                            <ul>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none font-bold Button'>laptops</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Tabslets</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Mobiles</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Cameras</Button>
                                                    </Link>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Smart Watches</Button>
                                                    </Link>
                                                </li>
                                            </ul>
                                    </div>
                                </div>
                            </li>
                            <li className="list-none relative">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Bags</Button>
                                </Link>
                                <div className="submenu absolute top-[120%] left-[0%]  h-[170px !importent] bg-white shadow-mb opacity-0 transition-all rounded-b-md">
                                    <div className="div2 min-w-[170px]">
                                            <ul>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none font-bold Button'>Men Bages</Button>
                                                    </Link>
                                                    <div className="submenu absolute top-[120%] left-[0%]  h-[170px !importent] bg-white shadow-mb opacity-0 transition-all rounded-b-md">
                                                        <div className="div2 min-w-[170px]">
                                                                <ul>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none font-bold Button'>Wallets</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Laptop Bags</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Camera Bags</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Crossbody Bags</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Travel Backpacks</Button>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                                <li className="list-none w-full">
                                                    <Link to="/" className='w-full'>
                                                    <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Women Bags</Button>
                                                    </Link>
                                                    <div className="submenu absolute top-[120%] left-[0%]  h-[170px !importent] bg-white shadow-mb opacity-0 transition-all rounded-b-md">
                                                        <div className="div2 min-w-[170px]">
                                                                <ul>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none font-bold Button'>Wallets</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Backpacks</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Leather Bags</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Top Handle Bags</Button>
                                                                        </Link>
                                                                    </li>
                                                                    <li className="list-none w-full">
                                                                        <Link to="/" className='w-full'>
                                                                        <Button className='!text-[rgba(0,0,0,0.8)] w-full !text-left !justify-start !rounded-none'>Shoulder Bags</Button>
                                                                        </Link>
                                                                    </li>
                                                                </ul>
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                    </div>
                                </div>
                            </li>
                            
                            <li className="list-none">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>FoorWear</Button> 
                                </Link>
                            </li>
                            <li className="list-none">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Groceries</Button>
                                </Link>
                            </li>
                            <li className="list-none">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Beauity</Button>
                                </Link>
                            </li>
                            <li className="list-none">
                                <Link to="/" className="link transition text-[14px] font-[500]">
                                    <Button className='link transition !font-[500] text-[rgba(0,0,0,0.8)] hover:!text-[#ff5252]'>Jewellery</Button>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="col_3 w-[18%]">
                        <p className='text-[14px] font-[500] flex items-center gap-3 mt-0 mb-0'><GoRocket/>Free International Delievery</p>
                    </div>
                </div>
            </nav>
            <NavigationPanel isOpenCatPanel={isOpenCatPanel} setIsOpenCatPanel={setIsOpenCatPanel}/>

        </>
    )
}
export default Navigation;