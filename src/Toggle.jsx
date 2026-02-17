import {useState} from 'react';
function Toggle(){
    const[darkMode,setDarkMode]=useState(false);
    return(
        <div style={{backgroundColor:darkMode?"black":"white",color:darkMode?"white":"black",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}>
            <h1>{darkMode?"Dark Mode":"Light Mode"}</h1>
            <button onClick={()=>setDarkMode(!darkMode)}>Toggle Mode</button>
            
        </div>
    )
}
export default Toggle;  