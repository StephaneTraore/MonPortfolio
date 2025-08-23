import logo from "../assets/react.svg"
import {FaLinkedin} from "react-icons/fa"
import {FaGithub} from "react-icons/fa"
import {FaInstagram} from "react-icons/fa"
const Navbar = () => {

  return (
    <>
    <nav className="mb-10 flex items-center justify-between py-6">
        <div className="flex  flex-shrink-0 items-center">
            <img className="mx-2 w-10" src={logo} alt="logo" />
        </div>

        <div className="  flex items-center justify-between text-2xl">
           <a
              href="www.linkedin.com/in/stephane-traore-52abaa226"
              target="_blank"
              rel="noopener noreferrer"
            >
            <FaLinkedin className="mr-3 " />
            </a>

             <a
              href="https://github.com/StephaneTraore"
              target="_blank"
              rel="noopener noreferrer"
            >
            <FaGithub className="mr-3" />
            </a>
            
            <FaInstagram />
        </div>
    </nav>
    </>
  )
}

export default Navbar
