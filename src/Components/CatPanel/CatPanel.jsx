import { Link } from 'react-router-dom';
import { RiDeleteBin3Line } from "react-icons/ri";
import Button from '@mui/material/Button';
const CatPanel =  () => {
    return(
        <>
          <div className="scroll w-full max-h-[300px] overflow-y-scroll py-3 overflow-hidden px-4">
            <div className="cartItem w-full flex items-center gap-4 border-b border-[rgba(0,0,0,0.2)] pb-4">
              <div className="img w-[25%] overflow-hidden h-[80px] rounded-md">
                <Link to="/product/fashion-101" className="block group">
                  <img
                    src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp"
                    alt="Fashion Product"
                    className="w-full transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
              </div>
            <div className="info w-[75%] pr-5 relative">
              <Link className='transition-all' to="/product/fashion-101"></Link><h4 className="text-[16px] font-[500]">
                A line Kurti with Sharara and Duppata
              </h4>
              <p className="flex items-center gap-5">
                <span>Qty: <span>2</span></span>
                <span className="text-primary font-[600]">Price :  $25</span>
              </p>
              <RiDeleteBin3Line className='link transition-all text-[20px] absolute top-[10px] right-[10px] cursor-pointer' />
            </div>
            </div>
            <div className="cartItem w-full flex items-center gap-4 border-b border-[rgba(0,0,0,0.2)] pb-4 pt-4">
              <div className="img w-[25%] overflow-hidden h-[80px] rounded-md">
                <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full'/>
              </div>
            <div className="info w-[75%] pr-5 relative">
              <h4 className="text-[16px] font-[500]">
                A line Kurti with Sharara and Duppata
              </h4>
              <p className="flex items-center gap-5">
                <span>Qty: <span>2</span></span>
                <span className="text-primary font-[600]">Price :  $25</span>
              </p>
              <RiDeleteBin3Line className='link transition-all text-[20px] absolute top-[10px] right-[10px] cursor-pointer' />
            </div>
            </div>
            <div className="cartItem w-full flex items-center gap-4 border-b border-[rgba(0,0,0,0.2)] pb-4 pt-4">
              <div className="img w-[25%] overflow-hidden h-[80px] rounded-md">
                <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full'/>
              </div>
            <div className="info w-[75%] pr-5 relative">
              <h4 className="text-[16px] font-[500]">
                A line Kurti with Sharara and Duppata
              </h4>
              <p className="flex items-center gap-5">
                <span>Qty: <span>2</span></span>
                <span className="text-primary font-[600]">Price :  $25</span>
              </p>
              <RiDeleteBin3Line className='link transition-all text-[20px] absolute top-[10px] right-[10px] cursor-pointer' />
            </div>
            </div>
            <div className="cartItem w-full flex items-center gap-4 border-b border-[rgba(0,0,0,0.2)] pb-4 pt-4">
              <div className="img w-[25%] overflow-hidden h-[80px] rounded-md">
                <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full'/>
              </div>
            <div className="info w-[75%] pr-5 relative">
              <h4 className="text-[16px] font-[500]">
                A line Kurti with Sharara and Duppata
              </h4>
              <p className="flex items-center gap-5">
                <span>Qty: <span>2</span></span>
                <span className="text-primary font-[600]">Price :  $25</span>
              </p>
              <RiDeleteBin3Line className='link transition-all text-[20px] absolute top-[10px] right-[10px] cursor-pointer' />
            </div>
            </div>
            <div className="cartItem w-full flex items-center gap-4 border-b border-[rgba(0,0,0,0.2)] pb-4 pt-4">
              <div className="img w-[25%] overflow-hidden h-[80px] rounded-md">
                <img src="https://api.spicezgold.com/download/file_1734529362999_gosriki-women-s-pink-ethnic-motifs-printed-kurta-with-trouser-dupatta-product-images-rvpkyh5qdr-0-202310141511.webp" alt="" className='w-full'/>
              </div>
            <div className="info w-[75%] pr-5 relative">
              <h4 className="text-[16px] font-[500]">
                A line Kurti with Sharara and Duppata
              </h4>
              <p className="flex items-center gap-5">
                <span>Qty: <span>2</span></span>
                <span className="text-primary font-[600]">Price :  $25</span>
              </p>
              <RiDeleteBin3Line className='link transition-all text-[20px] absolute top-[10px] right-[10px] cursor-pointer' />
            </div>
            </div>
                        
          </div>

          <br/>

          <div className="bottomsection absolute bottom-[10px] left-[10px] w-full overflow-hidden pr-5">
            <div className="bottominfo py-3 px-4 w-full border-t border-[rgba(0,0,0,0.2)] flex items-center justify-between flex-col">
              <div className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[600]">1 Items</span>
                <span className="text-primary font-bold">$86.00</span>
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[600]">Shipping</span>
                <span className='text-primary font-bold'>$8.00</span>
              </div>
            </div>

            <div className="bottomInfo py-3 px-3 w-full border-t border-[rgba(0,0,0,0.2)] flex items-center justify-between flex-col">
              <div className="flex items-center justify-between w-full">
                <span className="text-[14px] font-[600]">Total (tax excl.)</span>
                <span className='text-primary font-bold'>$93.00</span>
              </div>

              <br/>

              <div className="flex items-center justify-between w-full gap-3">
                <Link to="/cart" className='w-[50%] d-block'><Button className="btn-org btn-lg">View Cart</Button></Link>
                <Link to={`/checkOut`} className='w-[50%] d-block'><Button className="btn-org btn-lg">CheckOut</Button></Link>
              </div>
            </div>
          </div>


        </>
    )
}
export default CatPanel;