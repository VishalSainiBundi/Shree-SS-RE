"use client"

import { axiosApiInstance, notify } from "@/helper/helper"
import { useRouter } from "next/navigation"

const StatusBtn=({status, id, lable, flag, url})=>{

const route= useRouter()

const getTex=()=>{

    if(lable=="status") return status ? "Active" :"Inactive"
    if(lable=="is_top") return status ? "Top" :"Not top"
}

const toggel= ()=>{
axiosApiInstance.patch(`${url}status/${id}`,{flag}).then(
    (res)=>{
        notify(res.data.msg, res.data.flag )

        
        if(res.data.flag === 0){

            route.refresh()

        }
    }
).catch(
    (error)=> console.log(error.message)
)
}

    return(
        <td className=" px-6 py-5">
            
                
            

            <button onClick={toggel} className={`${status  ? "bg-green-500/10 text-green-400 border border-green-500" : "bg-red-600/10 text-red-500 border border-red-500/20" } px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap hover:bg-green-500/20 transition-all`}>
              {getTex()}
            </button>

          </td>

    )
}

export default StatusBtn