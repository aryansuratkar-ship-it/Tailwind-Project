import Navbar from './Navbar'
import Page1content from './Page1content'

function Section1 (props) {
    console.log(props.user)
    return (
        <div className="h-screen w-full ">
              <Navbar/>
              <Page1content  user={props.user}/>
        </div>
        
    )
}

export default Section1