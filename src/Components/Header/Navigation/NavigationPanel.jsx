import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { IoMdClose } from "react-icons/io";
import { FiMinusSquare } from 'react-icons/fi';
import CategoryCollapse from '../../CategoryCollapse/CategoryCollapse';

const NavigationPanel = ({ isOpenCatPanel, setIsOpenCatPanel }) => {

  const handleClose = () => {
    setIsOpenCatPanel(false);
  };

  const DrawerList = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onKeyDown={handleClose} // close on pressing Escape or other keys
      className="categoryPanel"
    >
      <h3 className="p-3 text-[18px] font-[600] flex items-center justify-between">Shop By Categories <IoMdClose onClick={handleClose} className='cursor-pointer text-[20px]'/></h3>

      <CategoryCollapse/>

    </Box>
  );

  return (
    <Drawer open={isOpenCatPanel} onClose={handleClose}>
      {DrawerList}
    </Drawer>
  );
};

export default NavigationPanel
