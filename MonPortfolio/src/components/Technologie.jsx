import {RiReactjsLine} from "react-icons/ri"
import {RiHtml5Fill} from "react-icons/ri"
import {RiCss3Fill} from "react-icons/ri"
import {RiJavascriptFill} from "react-icons/ri"
import {RiNodejsFill} from "react-icons/ri"
import { FaGit } from "react-icons/fa6";
import { SiMongodb, SiMysql } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaWordpress } from "react-icons/fa";


const Technologie = () => {
  return (
    <div className="border-b border-neutral-700 pb-10">
        <h2 className="my-10 text-center text-4xl ">Technologies</h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="rounded-2xl border-4 border-orange-700 p-4">
                <RiHtml5Fill className="text-7xl text-orange-700 " />
            </div>
            <div className="rounded-2xl border-4 border-blue-700 p-4">
                <RiCss3Fill className="text-7xl text-blue-700 " />
            </div>
            <div className="rounded-2xl border-4 border-yellow-400 p-4">
                <RiJavascriptFill className="text-7xl text-yellow-400 " />
            </div>
            <div className="rounded-2xl border-4 border-cyan-400 p-4">
                <RiReactjsLine className="text-7xl text-cyan-400 " />
            </div>
            <div className="rounded-2xl border-4 border-green-600 p-4">
                <RiNodejsFill className="text-7xl text-green-600 " />
            </div>
            <div className="rounded-2xl border-4 border-neutral-950 p-4">
                <FaGit className="text-7xl text-neutral-950 " />
            </div>
            <div className="rounded-2xl border-4 border-blue-400 p-4">
                <FaWordpress  className="text-7xl text-blue-400 " />
            </div>
            <div className="rounded-2xl border-4 border-green-600 p-4">
                <SiMongodb className="text-7xl text-green-600 " />
            </div>
            <div className="rounded-2xl border-4 border-neutral-950 p-4">
                <SiMysql className="text-7xl text-neutral-950 " />
            </div>
            <div className="rounded-2xl border-4 border-cyan-400 p-4">
                <RiTailwindCssFill className="text-7xl text-cyan-400 " />
            </div>
           
        </div>
    </div>
  )
}

export default Technologie
