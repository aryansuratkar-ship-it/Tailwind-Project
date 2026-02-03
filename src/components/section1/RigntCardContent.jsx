const RightCardContent = (props) => {
    
    
    return (
  <div className='absolute top-0 left-0 h-full w-full  p-6 flex flex-col justify-between'>
      
     <h2 className="bg-amber-50 h-10 text-2xl font-bold w-10  flex  justify-center items-center rounded-full">{props.id+1}</h2>
    <div className="">
      
      <p className="text-lg leading-normal text-white mb-10">Lorem ipsum dolor, sit amet ta veniam vel eius. Temporibus tenetur, pariatur iusto odio porro voluptatem nemo!</p>
    <div className="flex  justify-between">
      <button style ={{backgroundColor:props.color}}className="bg-blue-600 px-8 py-2 font-medium text-white rounded-full">{props.tag}</button>
      <button className="bg-blue-600 px-4 py-2 font-medium text-white rounded-full"><i class="ri-arrow-right-line"></i></button>
    </div>
    </div>
    
    </div>

    )
}

export default RightCardContent
