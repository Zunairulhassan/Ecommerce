import { Button } from '@mui/material';
import { FaRegSquarePlus } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { FiMinusSquare } from 'react-icons/fi';
import { useState } from 'react';
const CategoryCollapse = () => {
    const [sunmenuIndex, setSubmenuIndex]= useState(null);
    const [innerSubmenuIndex, setinnerSubmenuIndex] = useState(null);

    //main manu functionality
      const openSubmenu = (index) => {
        if (sunmenuIndex === index) {
          setSubmenuIndex(null); // Close submenu if it's already open
        }
        else{
          setSubmenuIndex(index); // Open submenu for the clicked category`
        }
      }
    
      //inner submenu functionality
      const openInnerMenu = (index) => {
        setinnerSubmenuIndex((innerSubmenuIndex) => (innerSubmenuIndex === index ? null : index))
      }
    
    return(
        <>
            <div className="scroll">
        <div className="w-full">
          
          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Fashion</Button>
          </Link> 
          {
            sunmenuIndex === 0 ? (
              <FiMinusSquare className='absolute top-[15px] right-[15px] cursor-pointer'onClick={()=>openSubmenu(0)}/>  
            ):
            (
              <FaRegSquarePlus className='absolute top-[15px] right-[15px] cursor-pointer'onClick={()=>openSubmenu(0)}/>  
            )
          } 
          
          {
            sunmenuIndex === 0 && (
                    <ul className="submenu  w-full pl-3">
                      <li className="list-none relative">
                        <Link to="/" className='w-full'>
                          <Button className='w-full !text-left !justify-start !py-3 !text-black'>Apparel</Button>
                        </Link>
                        {
                          innerSubmenuIndex === `0-0` ? (
                           <FiMinusSquare className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(`0-0`)}/>
                          ):
                          (
                            <FaRegSquarePlus className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(`0-0`)}/>
                          )
                        }

                        {
                          innerSubmenuIndex === `0-0` &&
                            <ul className="inner_submenu  w-full pl-3">
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Smart Tablet</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Crepe T-Shirt</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Lather Watch</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Rolling Diamond</Link>
                            </li>
                          </ul> 
                        }
                      </li>

                      <li className="list-none relative">
                        <Link to="/" className='w-full'>
                          <Button className='w-full !text-left !justify-start !py-3 !text-black'>OuterWere</Button>
                        </Link>
                        {
                          innerSubmenuIndex === `0-1` ? (
                           <FiMinusSquare className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(`0-1`)}/>
                          ):
                          (
                            <FaRegSquarePlus className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(`0-1`)}/>
                          )
                        }

                        {
                          innerSubmenuIndex === `0-1` &&
                            <ul className="inner_submenu  w-full pl-3">
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Smart Tablet</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Crepe T-Shirt</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Lather Watch</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Rolling Diamond</Link>
                            </li>
                            </ul> 
                        }
                      </li>

                      <li className="list-none relative">
                        <Link to="/" className='w-full'>
                          <Button className='w-full !text-left !justify-start !py-3 !text-black'>FooterWere</Button>
                        </Link>
                        {
                          innerSubmenuIndex === `0-2` ? (
                           <FiMinusSquare className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(`0-2`)}/>
                          ):
                          (
                            <FaRegSquarePlus className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(`0-2`)}/>
                          )
                        }

                        {
                          innerSubmenuIndex === `0-2` &&
                            <ul className="inner_submenu  w-full pl-3">
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Smart Tablet</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Crepe T-Shirt</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Lather Watch</Link>
                            </li>
                            <li className="list-none relative mb-1">
                              <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Rolling Diamond</Link>
                            </li>
                          </ul> 
                        }
                      </li>
                    </ul>
                  )     
          }     
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Jeweliery</Button>
          </Link>
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Watches</Button>
          </Link>
          </li>
          
          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>OuterWere</Button>
          </Link> 
          {
            sunmenuIndex === 1 ? (
              <FiMinusSquare className='absolute top-[15px] right-[15px] cursor-pointer'onClick={()=>openSubmenu(1)}/>  
            ):
            (
              <FaRegSquarePlus className='absolute top-[15px] right-[15px] cursor-pointer'onClick={()=>openSubmenu(1)}/>  
            )
          } 
          
                {
                  sunmenuIndex === 1 && (
                    <ul className="submenu w-full pl-3">
                    <li className="list-none relative">
                  <Link to="/" className='w-full'>
                    <Button className='w-full !text-left !justify-start !py-3 !text-black'>wasquet</Button>
                  </Link>
                  {
                    innerSubmenuIndex === 1 ? (
                     <FiMinusSquare className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(1)}/>
                    ):
                    (
                      <FaRegSquarePlus className='absolute top-[15px] right-[15px] cursor-pointer' onClick={() => openInnerMenu(1)}/>
                    )
                  }
                   
                    {
                      innerSubmenuIndex === 1 &&
                        <ul className="inner_submenu w-full pl-3">
                        <li className="list-none relative mb-1">
                          <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Smart Tablet</Link>
                        </li>
                        <li className="list-none relative mb-1">
                          <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Crepe T-Shirt</Link>
                        </li>
                        <li className="list-none relative mb-1">
                          <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Lather Watch</Link>
                        </li>
                        <li className="list-none relative mb-1">
                          <Link to="/" className='link w-full !text-left !justify-start !py-3 transition teaxt-[20px]'>Rolling Diamond</Link>
                        </li>
                      </ul> 
                    }
                    </li>
                  </ul>
                  )
                }
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Cosmetics</Button>
          </Link>
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Accessories</Button>
          </Link>
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Electronic</Button>
          </Link>
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Furniture</Button>
          </Link>
          </li>

          <li className="list-none flex items-center relative flex-col">
          <Link to="/" className='w-full'>
            <Button className='w-full !text-left !justify-start !py-3 !text-black'>Sunglesses</Button>
          </Link>
          </li>
          
        </div>
            </div>
        </>
    )
}
export default CategoryCollapse;