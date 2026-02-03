import RightCardContent from "./RigntCardContent"

const RightCard= (props)  => {
 return (
    <div className="h-full shrink-0 w-80 overflow-hidden relative bg-red-500 rounded-4xl"> 
    <img className='h-full w-full ' src={props.img}> 
    </img>
    <RightCardContent tag={props.tag} id={props.id} color={props.color}/>
    
    </div>
 )
}
export default RightCard