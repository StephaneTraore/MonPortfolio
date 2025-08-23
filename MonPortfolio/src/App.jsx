import './App.css'
import About from './components/About'
import Experiences from './components/Experiences'
import Hero from './components/Hero'
import Navbar from './components/navbar'
import Projects from './components/Projects'
import Technologie from './components/technologie'



function App() {

  return (
    <>
    <div className='overflow-x-hidden text-black antialiased 
        selection:bg-black selection:text-white' >
      <div className=' top-0 -z-10 h-full w-full'>      
        {/* <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] 
        [background-size:16px_16px]">
        </div> */}
        {/* <div class="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div class="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div> */}
        <div class="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"></div>
          <div className='container mx-auto px-8'>
            <Navbar /> 
            <Hero /> 
            <About /> 
            <Technologie /> 
            <Experiences /> 
            <Projects /> 

          </div>
       
        </div> 
      </div>    
    </>
  )
}

export default App
