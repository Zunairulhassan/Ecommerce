const QtyBox = () =>{
    return(
        <>
            <div className="QtyBox">
                <input defaultValue={1} type="number" className="w-full h-[40px] p-2 text-[15px] focus:outine-none border border-[rgba(0,0,0,0.7)] rounded-md"/>
            </div>
        </>
    )
}
export default QtyBox;