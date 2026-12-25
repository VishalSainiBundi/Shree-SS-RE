"use client"
import { axiosApiInstance, notify } from "@/helper/helper"
import { useRouter } from "next/navigation"
const DeleteBtn= ({id, url} )=>{
const route= useRouter()


const deleteUser =() =>{axiosApiInstance.delete(`${url}delete/${id}`).then(
    (response)=>{
        notify(response.data.msg, response.data.flag)
        if(response.data.flag===0){
route.refresh()
        }
    }
).catch(
    (error)=> console.log(error.message)
)
}

    return(
        <button onClick={deleteUser} className=" bg-hover: red-500 bg-red-500/10 text-red-400 border border-red-500/20 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-500/20 transition-all">
                Delete
              </button>
    )
}

export default DeleteBtn