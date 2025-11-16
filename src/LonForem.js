
import Modal from "./Modal"
import "./FormStyles.css"
import { useState } from "react"
import Mycom from "./MyCom"
import MyCom2 from "./MyCom2"
import { LonForemContext } from "./Contexts/LonFormContext"
import { LonForemContext2 } from "./Contexts/LonFormContext2"
import { useContext } from "react"
import { userContext } from "./Contexts/userContext"
export function LonForem(){
        const userData = useContext(userContext)

    const [errorMessags,setErrorMassags]=useState(null)
    const [showModel,setShowModel]=useState(false)
    const [lanInput,setLanInput]= useState({
        name:userData.name,
        phoneNamber:userData.phoneNumber,
        age:"",
        isEmploee:false,
        salaryRang:""
    })
    function handelFormSubmit(ev){
        ev.preventDefault()
        setErrorMassags(null)
        const {age ,phoneNamber}= lanInput;
        if(age<18 || age>100) {
            setErrorMassags("the age is not alloed")
        }
        else if(phoneNamber.length >10 || phoneNamber.length <12){
            setErrorMassags("the phone numbed is not allowed")
        }
        setShowModel(true)
      
        }
    const butDisabeld = 
    lanInput.name===""||
    lanInput.age===""||
    lanInput.phoneNamber===""||
    lanInput.isEmploee===false;
    
    function handelDivClic(){
        if(showModel){          setShowModel(false)

        }
    }
    function handlerPhoneInout(ev){
        setLanInput({...lanInput,phoneNamber:ev.target.value})
      
    }
    function handNameInput(value){
        setLanInput({...lanInput,name:value})
    }
    function handAgeInput(value){
        setLanInput({...lanInput,age:value})
    }
return(
   <div 
   onClick={handelDivClic} className="flex" style={{backgroundColor:"",flexDirection:"column"}}>
    <h1 style={{color:"white"}}> welcom {userData.userName}</h1>
  <form id="loan-form" className="flex" style={{flexDirection:"column"}}>
      <h1>Request a lone</h1>
         <hr></hr>
                <LonForemContext.Provider value={{
                    inputName:"name",
                    value:lanInput.name,
                    handInput:handNameInput
                }}>
                    <MyCom2 />
                    </LonForemContext.Provider>
                
                {/* <label>name</label>
                <input value={lanInput.name} onChange={(ev)=>{setLanInput({...lanInput,name:ev.target.value})}}/> */}
                 <hr></hr>
                 <LonForemContext2.Provider value={{
                    inputName:"phone number",
                    value:lanInput.phoneNamber,
                    handChainge:handlerPhoneInout
                 }}
                 
                 >
                     <Mycom />
                 </LonForemContext2.Provider>
               
                {/* value={lanInput.phoneNamber} inputName="phone number" handchenge={handlerPhoneInout} */}
                {/* <label>phone number</label>
                <input value={lanInput.phoneNamber} onChange={(ev)=>{setLanInput({...lanInput,phoneNamber:ev.target.value})}}/> */}
                
                 <hr></hr>
                 <LonForemContext.Provider value={{
                    inputName:"age",
                    value:lanInput.age,
                    handInput:handAgeInput
                 }}>
                     <MyCom2/>
                 </LonForemContext.Provider>
                
                {/* <label>age</label>
                <input value={lanInput.age} onChange={(ev)=>{setLanInput({...lanInput,age:ev.target.value})}}/> */}
                <hr></hr>
                <label style={{marginTop:"30"}}>Are you an employee</label>
                <input type="checkbox" checked={lanInput.isEmploee} onChange={(ev)=>{setLanInput({...lanInput,isEmploee:ev.target.checked})}}/>
                <label>salrs</label>
                <select value={lanInput.salaryRang} onChange={(ev)=>{setLanInput({...lanInput,salaryRang:ev.target.value})}}>
                    <option>lass then 500$</option>
                    <option>betewwn 1000 to 2000</option>
                    <option>above 2000$</option>
                </select>
                <hr></hr>
                <button className={butDisabeld ? "disabled":""} onClick={handelFormSubmit}
                 disabled={butDisabeld}
                id="submit-lona-but">submit</button>
            </form>
            <Modal errorMessag={errorMessags} isVasible={showModel}/>
        </div> 
    )
}        
