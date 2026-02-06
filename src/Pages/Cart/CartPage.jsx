import CartItem from './CartItems'
import Button from '@mui/material/Button';
import { IoBagHandleOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';

const CartPage = () =>{
    return(
        <>
            <section className="section py-5 pb-10">
                <div className="container w-[80%] max-w-[80%] flex gap-5">
                    <div className="leftPart w-[70%]">
                        <div className="shadow-md rounded-md bg-white mt-3">
                            <div className="py-2 px-3 border-b border-[rgba(0,0,0,0,1)]">
                                <h2>Your cart</h2>
                                <p className="mt-0">
                                    There are <span className="font-bold text-primary">2</span> products in your cart
                                </p>
                            </div>
                            <CartItem size="S" qty={1}/>
                            <CartItem size="S" qty={1}/>
                            <CartItem size="S" qty={1}/>
                            <CartItem size="S" qty={1}/>
                            <CartItem size="S" qty={1}/>
                            <CartItem size="S" qty={1}/>
                            
                        </div>
                    </div>

                    <div className="rightPart w-[30%] mt-3">
                        <div className="shadow-md rounded-md bg-white p-5">
                            <h3 className="pb-3">Cart Totals</h3>
                            <hr/>

                            <p className="flex items-center justify-between mt-3">
                                <span className="text-[14px] font-[500]">Sub Total</span>
                                <span className="text-primary font-bold">Sub Total</span>
                            </p>
                            <p className="flex items-center justify-between mt-3">
                                <span className="text-[14px] font-[500]">Shipping</span>
                                <span className="font-bold">Free</span>
                            </p>
                            <p className="flex items-center justify-between mt-3">
                                <span className="text-[14px] font-[500]">Estimate For</span>
                                <span className="font-bold">United KingDom</span>
                            </p>
                            <p className="flex items-center justify-between mt-3">
                                <span className="text-[14px] font-[500]">Total</span>
                                <span className="text-primary font-bold">$1,300.00</span>
                            </p>

                            <br/>
                            <Link to={`/checkOut`} className='w-[50%] d-block'>
                            <Button className="btn-org btn-lg"><IoBagHandleOutline className='text-[17px] font-[500] mr-1'/>CheckOut</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default CartPage;