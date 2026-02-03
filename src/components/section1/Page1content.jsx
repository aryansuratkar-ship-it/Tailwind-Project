import LeftContent from "./LeftContent"
import RightContent from "./RightContent"


function Page1content (props) {
    return (
        <div className='py-10 h-[90vh] flex items-center gap-10  px-18'>  
        
        <LeftContent/>
        <RightContent user={props.user}/>
        </div>
    )
}

export default Page1content