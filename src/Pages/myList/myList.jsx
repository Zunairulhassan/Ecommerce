import MyListItem from './MyListItems';
import MyAccountSlider from '../../Components/MyAccountSlider/MyAccountSlider';

const MyList = () =>{
    return(
        <>
            <section className="py-10 w-full">
              <div className="container flex gap-5">
                <div className="w-[25%]">
                  <MyAccountSlider/>
                </div>
            
                <div className="col2 w-[70%]">
                  <div className="shadow-md rounded-md bg-white mb-2">
                    <div className="py-2 px-3 border-b border-[rgba(0,0,0,0,1)]">
                        <h2>My List</h2>
                        <p className="mt-0">
                            There are <span className="font-bold text-primary">2</span> products in your List
                        </p>
                    </div>
                    <MyListItem/>
                    <MyListItem/>
                    <MyListItem/>
                    <MyListItem/>
                    <MyListItem/>
                    <MyListItem/>

                    </div>
                </div>
            
              </div>
            </section>
        </>
    )
}
export default MyList;