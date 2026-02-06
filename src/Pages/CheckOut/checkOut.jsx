import TextField from '@mui/material/TextField';
import { IoBagCheckOutline } from "react-icons/io5";
import Button from '@mui/material/Button';
const checkOut =()=>{
    return(
        <>
            <section className="py-10">
                <div className="container flex gap-5">
                    <div className="leftcol w-[70%]">
                        <div className="card bg-white shadow-md p-5 rounded-md w-full">
                            <h1 className="text-[15px] font-[600]">Billing Detail</h1>
                            <form action="" className="w-full mt-5">
                                <div className="flex items-center gap-3 pb-5">
                                    <div className="col w-[50%]">
                                        <TextField className='w-full' label="Full Name*" size='small' variant="outlined" />                                        
                                    </div>
                                    <div className="col w-[50%]">
                                        <TextField className='w-full' type="email" label="Email*" size='small' variant="outlined" />
                                    </div>
                                </div>
                                <h5 className="mb-3 text-[14px] font-[500]">Street Address *</h5>
                                <div className="flex items-center gap-5 pb-5">
                                    <div className="col w-[100%]">
                                        <TextField className='w-full' label="House Number and Street Name*" size='small' variant="outlined" />
                                    </div>
                                </div>
                                <div className="flex items-center gap-5 pb-5">
                                    <div className="col w-[100%]">
                                        <TextField className='w-full' label="Apartment, suite, unit, etc. (optional)" size='small' variant="outlined" />
                                    </div>
                                </div>
                                <h5 className="mb-3 text-[14px] font-[500]">Town / City *</h5>
                                <div className="flex items-center gap-5 pb-5">
                                    <div className="col w-[100%]">
                                        <TextField className='w-full' label="City*" size='small' variant="outlined" />
                                    </div>
                                </div>
                                <h5 className="mb-3 text-[14px] font-[500]">State / Country *</h5>
                                <div className="flex items-center gap-5 pb-5">
                                    <div className="col w-[100%]">
                                        <TextField className='w-full' label="State" size='small' variant="outlined" />
                                    </div>
                                </div>
                                <h5 className="mb-3 text-[14px] font-[500]">PostCode / Zip *</h5>
                                <div className="flex items-center gap-5 pb-5">
                                    <div className="col w-[50%]">
                                        <TextField className='w-full' label="Zip Code" size='small' variant="outlined" />
                                    </div>
                                    <div className="col w-[50%]">
                                        <TextField className='w-full' label="Phone Number*" size='small' variant="outlined" />                                        
                                    </div>
                                </div>

                            </form>
                        </div>
                    </div>

                    <div className="rightCol w-[30%]">
                        <div className="card shadow-md bg-white p-5 rounded-md">
                            <h2 className="mb-4 text-[15px] font-[600]">Your Order</h2>

                            <div className="flex items-center justify-between py-3 border-t border-b border-[rgba(0,0,0,0.1)]">
                                <span className="text-[14px] font-[600]">Product</span>
                                <span className="text-[14px] font-[600]">SubTotal</span>
                            </div>
                            <div className=" mb-3 scroll max-h-[200px] overflow-y-scroll overflow-x-hidden pr-3">
                                <div className="flex items-center justify-between py-3">
                                <div className="part1 flex items-center gap-3">
                                    <div className="img w-[50px] h-[50px] object-cover overflow-hidden rounded-dm group cursor-pointer">
                                        <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full transition-all group-hover:scale-105' />
                                    </div>
                                    <div className="info">
                                        <h4 className="text-[14px]">A-Line Kurti With Sh...</h4>
                                        <span className="text-[13px]">Qty : 1</span>
                                    </div>
                                </div>

                                <span className="text-[13px] font-[500]">$1,300.00</span>
                                </div>

                                <div className="flex items-center justify-between">
                                <div className="part1 flex items-center gap-3">
                                    <div className="img w-[50px] h-[50px] object-cover overflow-hidden rounded-dm group cursor-pointer">
                                        <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full transition-all group-hover:scale-105' />
                                    </div>
                                    <div className="info">
                                        <h4 className="text-[14px]">A-Line Kurti With Sh...</h4>
                                        <span className="text-[13px]">Qty : 1</span>
                                    </div>
                                </div>

                                <span className="text-[13px] font-[500]">$1,300.00</span>
                                </div>

                                <div className="flex items-center justify-between py-3">
                                <div className="part1 flex items-center gap-3">
                                    <div className="img w-[50px] h-[50px] object-cover overflow-hidden rounded-dm group cursor-pointer">
                                        <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full transition-all group-hover:scale-105' />
                                    </div>
                                    <div className="info">
                                        <h4 className="text-[14px]">A-Line Kurti With Sh...</h4>
                                        <span className="text-[13px]">Qty : 1</span>
                                    </div>
                                </div>

                                <span className="text-[13px] font-[500]">$1,300.00</span>
                                </div>

                                <div className="flex items-center justify-between">
                                <div className="part1 flex items-center gap-3">
                                    <div className="img w-[50px] h-[50px] object-cover overflow-hidden rounded-dm group cursor-pointer">
                                        <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full transition-all group-hover:scale-105' />
                                    </div>
                                    <div className="info">
                                        <h4 className="text-[14px]">A-Line Kurti With Sh...</h4>
                                        <span className="text-[13px]">Qty : 1</span>
                                    </div>
                                </div>

                                <span className="text-[13px] font-[500]">$1,300.00</span>
                                </div>
                            </div>

                            <Button className="btn-org btn-lg w-full"><IoBagCheckOutline className='text-[18px] mr-1'/>CheckOut</Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default checkOut;