import RightCard from "./RightCard";
import RightCardContent from "./RigntCardContent";

const RightContent  = (props) => {
  return (
    <div id="right" className='h-full w-2/3   flex flex-nowrap overflow-x-auto gap-10  ' >
    
     {props.user.map(function (elem,idx) {
      return (
        <RightCard img={elem.image} color={elem.color} tag={elem.tag} key={idx} id={idx}/>
      )
     })}
    </div>
  )
}
export default RightContent ;