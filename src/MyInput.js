import { useContext } from "react"
import { LonForemContext } from "./Contexts/LonFormContext"
import { userContext } from "./Contexts/userContext"

export default function MyInput(){
    const myContext=useContext(LonForemContext);
    const userDatat=useContext(userContext)
    return(
        <>
        <label> {userDatat.name} {myContext.inputName}</label>
                <input value={myContext.value}
                 onChange={(ev)=>{
                    myContext.handInput(ev.target.value)}}/>
        </>
    )
}