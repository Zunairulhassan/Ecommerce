import { LiaShippingFastSolid } from 'react-icons/lia';
import { PiKeyReturnLight } from "react-icons/pi";
import { TfiWallet } from "react-icons/tfi";
import { GoGift } from "react-icons/go";
import { BiSupport } from "react-icons/bi";
import { Link } from 'react-router-dom';
import { LuMessageSquareMore } from "react-icons/lu";
import  Button  from '@mui/material/Button';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { RiFacebookLine } from "react-icons/ri";
import { IoLogoInstagram } from "react-icons/io";
import { PiPinterestLogoBold } from "react-icons/pi";
import { AiOutlineYoutube } from "react-icons/ai";
import { CiTwitter } from "react-icons/ci";
import card1 from '../../images/card1.png'
import card2 from '../../images/card2.png'
import card3 from '../../images/card3.png'
import card4 from '../../images/card4.png'
import { IoMdClose } from "react-icons/io";

import Drawer from '@mui/material/Drawer';
import CartPanel from '../../Components/CatPanel/CatPanel';
import { useContext } from 'react';
import { MyContext } from '../../App';


const footer = () => {
    const context = useContext(MyContext)
    return (
        <>
        <footer className="py-6 bg-[#fafafa] mt-4">
            <div className="container">
                <div className="flex items-center justify-center gap-2 pb-5  ">
                    <div className="col flex items-center justify-center flex-col group w-[15%]">
                        <LiaShippingFastSolid className='text-[50px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1'/>
                        <h3 className='text-[16px] font-[600] mt-3'>Free Shipping</h3>
                        <p className="text-[12px] font-[500]">For all Order Over $100</p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[15%]">
                        <PiKeyReturnLight className='text-[50px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1'/>
                        <h3 className='text-[16px] font-[600] mt-3'>30 Days Returns</h3>
                        <p className="text-[12px] font-[500]">For an Exchange Product</p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[15%]">
                        <TfiWallet className='text-[50px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1'/>
                        <h3 className='text-[16px] font-[600] mt-3'>Secure Payment</h3>
                        <p className="text-[12px] font-[500]">Payment Cards Accepted</p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[15%]">
                        <GoGift className='text-[50px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1'/>
                        <h3 className='text-[16px] font-[600] mt-3'>Special Gifts</h3>
                        <p className="text-[12px] font-[500]">Our First Product Order</p>
                    </div>
                    <div className="col flex items-center justify-center flex-col group w-[15%]">
                        <BiSupport className='text-[50px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1'/>
                        <h3 className='text-[16px] font-[600] mt-3'>Support 24/7</h3>
                        <p className="text-[12px] font-[500]">Contect Us Anytime</p>
                    </div>
                </div>
            
                <hr/>

                <div className="flex items-center justify-center gap-5 border-b border-gray-400 mt-3 pb-3 mb-[3px]">
                    <div className="col flex items-center justify-center  group w-[20%] gap-3 ">
                        <LiaShippingFastSolid className='text-[35px] transition-all duration-300 group-hover:text-primary group-hover:-transition-y-1 mt-2'/>
                        <h3 className="text-[13px] font-[500] mt-3">EveryDay fresh products</h3>
                        <div className="w-[1px] ml-2 mt-2 h-[30px] bg-slate-500"></div>
                    </div>
                    <div className="col flex items-center justify-center  group w-[20%] gap-3 ">
                        <PiKeyReturnLight className='text-[35px] transition-all duration-300 group-hover:text-primary group-hover:-transition-y-1 mt-3'/>
                        <h3 className="text-[13px] font-[500] mt-3">Free delievery for order of $70</h3>
                        <div className="w-[1px] ml-2 mt-2 h-[30px] bg-slate-500"></div>
                    </div>
                    <div className="col flex items-center justify-center  group w-[20%] gap-3 ">
                        <TfiWallet className='text-[30px] transition-all duration-300 group-hover:text-primary group-hover:-transition-y-1 mt-2'/>
                        <h3 className="text-[13px] font-[500] mt-3">Daily Mega Discounts</h3>
                        <div className="w-[1px] ml-2 mt-2 h-[30px] bg-slate-500"></div>
                    </div>
                    <div className="col flex items-center justify-center  group w-[20%] gap-3 ">
                        <GoGift className='text-[30px] transition-all duration-300 group-hover:text-primary group-hover:-transition-y-1 mt-2'/>
                        <h3 className="text-[13px] font-[500] mt-3">Best price on the market</h3>
                        <div className="w-[1px] ml-2 mt-2 h-[30px] bg-slate-500"></div>
                    </div>
                </div>

                <div className="footer flex py-8">
                    <div className="part1 w-[25%] border-r border-[rgba(0,0,0,0.1)]">
                        <h2 className="text-[18px] font-[600] mb-4">Contact Us</h2>
                        <p className="text-[13px] font-[400] pb-4">ClassyShop - Mega Supper Store <br/>507-Union Trade Centre France</p>
                        <Link className="link text-[13px]" to="mailto:someone@example.com">sales@yourcompany.com</Link>
                        <span className="text-[22px] mb-5 font-[600] block w-full mt-3 text-primary">(+91) 9876-543-210</span>
                        <div className="flex items-center gap-2">
                            <LuMessageSquareMore className='text-[40px] text-primary'/>
                            <span className="text-[16px] font-[600]">Online Chat<br/> Get Expert Help</span>
                        </div>
                    </div>

                    <div className="part2 w-[40%] flex pl-8">
                        <div className="part2-col1 w-[50%]">
                            <h2 className="text-[20px] font-[600] mb-4">Proucts</h2>

                            <ul className="list">
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Price Drop</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>New Products</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Best Sales</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Contect Us</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Sitemap</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Stories</Link></li>

                            </ul>
                        </div>

                        <div className="part2-col1 w-[50%]">
                            <h2 className="text-[20px] font-[600] mb-4">Our Company</h2>

                            <ul className="list">
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Delievery</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Legal Notice</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Terms and Condition of Use</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>About Us</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Scure Payment</Link></li>
                                <li className="list-none text-[14px] w-full mb-2"><Link to="/" className='link'>Login</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className="part2 w-[35%] flex pl-8 flex-col pr-8">
                        <h2 className="text-[18px] font-[600] mb-4">Subscribe to newsletter</h2>
                        <p className="text-[14px]">Subscribe to our newsletter to get <br/> news about special descount.</p>
                        <form action="" className="mt-5">
                            <input type="text" className="w-full h-[45px] border outline-none pl-4 pr-4 mb-2 rounded-sm focus:border-[rgba(0,0,0,0.3)]" placeholder='Your Email Address' />
                            <Button className="btn-org">SUBSCRIBE</Button>
                            <FormControlLabel control={<Checkbox defaultChecked />} label="I agree to the condition and the privacy policy" />
                        </form>
                    </div>
                </div>
            </div>
        </footer>
        <div className="bootomStrip border-t border-[rgba(0,0,0,0.1)] py-3 bg-white">
            <div className="container flex items-center justify-between">
                <ul className='flex items-center gap-2'>
                    <li className="list-none">
                        <Link className="rounded-full w-[35px] h-[35px] border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all">
                            <RiFacebookLine className='text-[20px] group-hover:text-white'/>
                        </Link>
                    </li>
                    <li className="list-none">
                        <Link className="rounded-full w-[35px] h-[35px] border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all">
                            <CiTwitter className='text-[20px] group-hover:text-white'/>
                        </Link>
                    </li>
                    <li className="list-none">
                        <Link className="rounded-full w-[35px] h-[35px] border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all">
                            <PiPinterestLogoBold className='text-[20px] group-hover:text-white'/>
                        </Link>
                    </li>
                    <li className="list-none">
                        <Link className="rounded-full w-[35px] h-[35px] border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all">
                            <AiOutlineYoutube className='text-[20px] group-hover:text-white'/>
                        </Link>
                    </li>
                    <li className="list-none">
                        <Link className="rounded-full w-[35px] h-[35px] border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all">
                            <IoLogoInstagram className='text-[20px] group-hover:text-white'/>
                        </Link>
                    </li>
                </ul>

                <p className='text-[13px] text-center mb-0'>© 2025 - Ecommerece by PrestaShop</p>

                <div className="flex items-center ">
                    <img src={card1} alt="images" className='h-[35px] w-[60px]'/>
                    <img src={card2} alt="images" className='h-[35px] w-[60px]'/>
                    <img src={card3} alt="images" className='h-[35px] w-[60px]'/>
                    <img src={card4} alt="images" className='h-[35px] w-[60px]'/>
                </div>

            </div>
        </div>


        <Drawer open={context.openCardPanel} onClose={context.toggleCartPanel(false)} anchor='right' className='cardPanel overflow-hidden'>
          <div className="flex items-center justify-between py-3 px-4 gap-3 border-b border-[#000] overflow-hidden">
            <h4 className="text-[17px] font-[600]">Shopping Cart (1)</h4>
            <IoMdClose className='text-[20px] cursor-pointer' onClick={context.toggleCartPanel(false)} />
          </div>
          
            <CartPanel/>
            
        </Drawer>
        </>
    )
}
export default footer;