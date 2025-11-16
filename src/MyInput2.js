import { LonForemContext2 } from "./Contexts/LonFormContext2"
import { useContext } from "react"
import { userContext } from "./Contexts/userContext"
export default function MyInput2(){
    const myContext2 =useContext(LonForemContext2);
    const userData=useContext(userContext)
    return(
        <>
         <label>{userData.name} {myContext2.inputName}</label>
                <input value={myContext2.value} onChange={myContext2.handChainge}/>
        </>
    )
}