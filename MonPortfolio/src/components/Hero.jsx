import {HERO_CONTENT} from "../constants"
import profil from "../assets/profil.JPG"
const Hero = () => {
  return (
    <>
    <div className="border-b border-neutral-700 pb-4 lg:mb-10">
        <div className=" flex flex-wrap">
            <div className="w-full lg:w-1/2">
                <div className="flex flex-col items-center lg:items-start">
                    <h1 className="pb-10 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl" > Traore Abel Stephane </h1>
                    <span className="bg-gradient-to-r from-pink-300 via-slate-500
                     to-purple-500 bg-clip-text tracking-tight text-transparent lg:text-4xl">
                        Developpeur FrontEnd
                    </span>

                    <p className="my-2 max-w-xl py-6 font-light tracking-tighter" >{HERO_CONTENT}</p>
                </div>
            </div>
            {/* profill */}
            <div className="w-full lg:w-1/2 lg:p-8">
                <div className="flex justify-center ">
                    <img className="w-[25.0rem] h-[30.0rem]  rounded-xl" src={profil} alt="photo de profil" />
                </div>
            </div>
        </div>
      
    </div>
    </>
  )
}

export default Hero
