import "./FormStyles.css"
export default function Modal({isVasible ,errorMessag=null }){
  if(isVasible){
    return (
    <div id="modal">
       <div id="modal-content">
        <h1 style={{color:errorMessag ? "red"  : "green"}}>
          {errorMessag !=null? errorMessag :"the form  submitted suscesfall  "}
        </h1>
       </div>
    </div>
)
  }else{ 
    return(
      <>null</>
    )
  }

}
