import './App.css';
import { LonForem } from './LonForem';
import { userContext } from './Contexts/userContext';
import { Route ,Routes } from 'react-router-dom';
function App(){
  return (
    <div>
    <userContext.Provider value={{
      userName:"moh2505",
      name:"mohmmed",
      email:"moh@gmail.com",
      phoneNumber:"0580445205"

    }}>
       <div className="App" style={{marginTop:"250px"}}>
     <LonForem />
    </div>
  
    </userContext.Provider>

    <Routes>
      <Route path='/halloo' element={<h1>ygtuy </h1>}/>
    </Routes>
    </div>
  );
}

export default App;
