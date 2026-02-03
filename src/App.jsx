
import './App.css'

import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'


function App() {
 
  const user = [
    {
      image:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'RoyalBlue',
      tag:'Satisfied'
    },
    {
      image:'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'pink',
      tag:'UnderServed'
    },
    {
      image:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'black',
      tag:'UnderBanked'
    },
    {
      image:'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'olive',
      tag:'Sexy'
    }
  ]

  return (
    <>
            
      <Section1 user={user}/>
      <Section2/>
 
      </>
  )
}

export default App
