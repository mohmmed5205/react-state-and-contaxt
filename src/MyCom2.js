import { useContext } from "react"
import MyInput from "./MyInput"
import { LonForemContext } from "./Contexts/LonFormContext"

export default function MyCom2(){
    const{inputName,value,handInput}= useContext(LonForemContext)
    return(
        <>
        <h1>heder</h1>
        <MyInput value={value} handInput={handInput} inputName={inputName}/>
        <h1>foter</h1>
        </>
    )
}