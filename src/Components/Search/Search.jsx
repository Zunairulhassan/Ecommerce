import '../Search/Search.css';
import Button from '@mui/material/Button';
import { IoSearch } from "react-icons/io5";
const Search = () =>{
    return(
        <div className="searchBox w-[100] h-[50px] bg-[#e5e5e5] rounded-[5px] relative p-2">
            <input type="text" className="w-full h-[35px] focus:outline-none bg-inherit p-2 text-[15px]" placeholder="Search For Products....." />
        <Button className='!absolute right-[1px] z-50 !w-[35px] !m-w[35px] h-[35px] !rounded-full !text-black'><IoSearch className='text-black text-[20px]'/></Button>
        </div>
    )
} 
export default Search;