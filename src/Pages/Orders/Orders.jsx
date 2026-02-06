import { Button } from '@mui/material';
import MyAccountSlider from '../../Components/MyAccountSlider/MyAccountSlider';
import Bedge from '../../Components/Bedge/Bedge'
import { FaAngleDown } from "react-icons/fa6";
import React, { useState } from 'react';

const Orders = () => {
    const [isOpenOrderProducts, setIsOpenOrderProducts] = useState(false);
    const isShowOrderProducts = (index) => {
        if (isOpenOrderProducts === index) {
            setIsOpenOrderProducts(null);
        } else{
            setIsOpenOrderProducts(index);
        }
    }
    return (
        <section className="py-10 w-full">
            <div className="container flex gap-5">
                <div className="w-[25%]">
                    <MyAccountSlider />
                </div>

                <div className="col2 w-[80%] overflow-x-auto">
                    <div className="shadow-md rounded-md bg-white mb-2">
                        <div className="py-2 px-3 border-b border-[rgba(0,0,0,0.1)]">
                            <h2>My Orders</h2>
                            <p className="mt-0">
                                There are <span className="font-bold text-primary">2</span> My Orders
                            </p>

                            {/* Table wrapper for horizontal scroll */}
                            <div className="overflow-x-auto mt-4">
                                <table className="w-full min-w-[1000px] text-sm text-left text-gray-500">
                                    <thead className="text-xs text-gray-900 uppercase bg-gray-100">
                                        <tr>
                                            <th className="px-6 py-3">&nbsp;</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Order Id</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Payment Id</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Products</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Name</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Phone No</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Address</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Pincode</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Total Amount</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Email</th>
                                            <th className="px-6 py-3 whitespace-nowrap">User Id</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Order status</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="bg-white border-b">
                                            <td className="px-6 py-4"><Button className='!w-[35px] !h-[35px] !min-w-[35px] !rounded-full bg-[#f1f1f1]' onClick={()=>isShowOrderProducts(0)}>
                                                {
                                                    isOpenOrderProducts === 0 ? <FaAngleDown className='text-[16px] text-[rgba(0,0,0,0.7)] rotate-180'/> : <FaAngleDown className='text-[16px] text-[rgba(0,0,0,0.7)]'/>
                                                }
                                            </Button></td>
                                            <td className="px-6 py-4 text-primary">PAY98765</td>
                                            <td className="px-6 py-4 text-primary">Wheelchair</td>
                                            <td className="px-6 py-4">John Doe</td>
                                            <td className="px-6 py-4">+123456789</td>
                                            <td className="px-6 py-4">123 Main St, NY</td>
                                            <td className="px-6 py-4">10001</td>
                                            <td className="px-6 py-4">$250</td>
                                            <td className="px-6 py-4">john@example.com</td>
                                            <td className="px-6 py-4 text-primary">USR123</td>
                                            <td className="px-6 py-4"><Bedge status="pending"/></td>
                                            <td className="px-6 py-4">2025-08-05</td>
                                        </tr>

                                        {
                                            isOpenOrderProducts === 0 && (
                                            <>    
                                                <tr>
                                                    <td className='pl-24' colSpan="6">
                                                        <div className="overflow-x-auto mt-4">
                                                        <table className="w-full min-w-[1000px] text-sm text-left text-gray-500">
                                                            <thead className="text-xs text-gray-900 uppercase bg-gray-100">
                                                                <tr>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Id</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Tittle</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Image</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Quantity</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Price</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Sub Total</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr className="bg-white border-b">
                                                                    <td className="px-6 py-4">123458808089</td>
                                                                    <td className="px-6 py-4">akakfjakfjklasnxm,vnzxm,kjdsfklal</td>
                                                                    <td className="px-6 py-4"><img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-[40px] h-[40px]  rounded-md object-cover'/></td>
                                                                    <td className="px-6 py-4">1</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                </tr>


                                                                <tr>
                                                                    <td className='bg-[#f1f1f1]' colSpan="12"></td>
                                                                </tr>
                                                                {/* Add more <tr> entries as needed */}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    </td>
                                                </tr>
                                                                                                <tr>
                                                    <td className='pl-24' colSpan="6">
                                                        <div className="overflow-x-auto mt-4">
                                                        <table className="w-full min-w-[1000px] text-sm text-left text-gray-500">
                                                            <thead className="text-xs text-gray-900 uppercase bg-gray-100">
                                                                <tr>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Id</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Tittle</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Image</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Quantity</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Price</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Sub Total</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr className="bg-white border-b">
                                                                    <td className="px-6 py-4">123458808089</td>
                                                                    <td className="px-6 py-4">akakfjakfjklasnxm,vnzxm,kjdsfklal</td>
                                                                    <td className="px-6 py-4"><img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-[40px] h-[40px]  rounded-md object-cover'/></td>
                                                                    <td className="px-6 py-4">1</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                </tr>


                                                                <tr>
                                                                    <td className='bg-[#f1f1f1]' colSpan="12"></td>
                                                                </tr>
                                                                {/* Add more <tr> entries as needed */}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    </td>
                                                </tr>
                                            </>  
                                            )
                                        }
                                        {/* Add more <tr> entries as needed */}
                                    </tbody>
                                    <thead className="text-xs text-gray-900 uppercase bg-gray-100">
                                        <tr>
                                            <th className="px-6 py-3">&nbsp;</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Order Id</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Payment Id</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Products</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Name</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Phone No</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Address</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Pincode</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Total Amount</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Email</th>
                                            <th className="px-6 py-3 whitespace-nowrap">User Id</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Order status</th>
                                            <th className="px-6 py-3 whitespace-nowrap">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="bg-white border-b">
                                            <td className="px-6 py-4"><Button className='!w-[35px] !h-[35px] !min-w-[35px] !rounded-full bg-[#f1f1f1]' onClick={()=>isShowOrderProducts(1)}>
                                                {
                                                    isOpenOrderProducts === 1 ? <FaAngleDown className='text-[16px] text-[rgba(0,0,0,0.7)] rotate-180'/> : <FaAngleDown className='text-[16px] text-[rgba(0,0,0,0.7)]'/>
                                                }
                                            </Button></td>
                                            <td className="px-6 py-4 text-primary">PAY98765</td>
                                            <td className="px-6 py-4 text-primary">Wheelchair</td>
                                            <td className="px-6 py-4">John Doe</td>
                                            <td className="px-6 py-4">+123456789</td>
                                            <td className="px-6 py-4">123 Main St, NY</td>
                                            <td className="px-6 py-4">10001</td>
                                            <td className="px-6 py-4">$250</td>
                                            <td className="px-6 py-4">john@example.com</td>
                                            <td className="px-6 py-4 text-primary">USR123</td>
                                            <td className="px-6 py-4"><Bedge status="pending"/></td>
                                            <td className="px-6 py-4">2025-08-05</td>
                                        </tr>

                                        {
                                            isOpenOrderProducts === 1 && (
                                            <>    
                                                <tr>
                                                    <td className='pl-24' colSpan="6">
                                                        <div className="overflow-x-auto mt-4">
                                                        <table className="w-full min-w-[1000px] text-sm text-left text-gray-500">
                                                            <thead className="text-xs text-gray-900 uppercase bg-gray-100">
                                                                <tr>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Id</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Tittle</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Image</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Quantity</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Price</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Sub Total</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr className="bg-white border-b">
                                                                    <td className="px-6 py-4">123458808089</td>
                                                                    <td className="px-6 py-4">akakfjakfjklasnxm,vnzxm,kjdsfklal</td>
                                                                    <td className="px-6 py-4"><img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-[40px] h-[40px]  rounded-md object-cover'/></td>
                                                                    <td className="px-6 py-4">1</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                </tr>


                                                                <tr>
                                                                    <td className='bg-[#f1f1f1]' colSpan="12"></td>
                                                                </tr>
                                                                {/* Add more <tr> entries as needed */}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    </td>
                                                </tr>
                                                                                                <tr>
                                                    <td className='pl-24' colSpan="6">
                                                        <div className="overflow-x-auto mt-4">
                                                        <table className="w-full min-w-[1000px] text-sm text-left text-gray-500">
                                                            <thead className="text-xs text-gray-900 uppercase bg-gray-100">
                                                                <tr>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Id</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Product Tittle</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Image</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Quantity</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Price</th>
                                                                    <th className="px-6 py-3 whitespace-nowrap">Sub Total</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr className="bg-white border-b">
                                                                    <td className="px-6 py-4">123458808089</td>
                                                                    <td className="px-6 py-4">akakfjakfjklasnxm,vnzxm,kjdsfklal</td>
                                                                    <td className="px-6 py-4"><img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-[40px] h-[40px]  rounded-md object-cover'/></td>
                                                                    <td className="px-6 py-4">1</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                    <td className="px-6 py-4">1300</td>
                                                                </tr>


                                                                <tr>
                                                                    <td className='bg-[#f1f1f1]' colSpan="12"></td>
                                                                </tr>
                                                                {/* Add more <tr> entries as needed */}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                    </td>
                                                </tr>
                                            </>  
                                            )
                                        }
                                        {/* Add more <tr> entries as needed */}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Orders;