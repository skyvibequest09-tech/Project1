import React from 'react'
import './App.css'


import H1 from './New/H1'
import Img from './New/Img'
import H2 from './New/H2'
import H3 from './New/H3'
import H4 from './New/H4'
import H5 from './New/H5'
import H6 from './New/H6'
 import {BrowserRouter, Routes, Route} from 'react-router-dom'






function App() {

  return (
    <>
   




{/* <div><H1/></div>
<div><H2/></div>
<div><H3/></div>
<div><H4/></div>
<div><H5/></div>
<div><H6/></div> */}

 <BrowserRouter>
 <H1/>
<Routes>

 <Route path='/img' element= {<Img/>}/>
<Route path='/h2' element= {<H2/>}/>
<Route path='/h3' element= {<H3/>}/>
 <Route path='/h4' element= {<H4/>}/>
<Route path='/h5' element= {<H5/>}/>
</Routes>
 <H6/>
</BrowserRouter>
 



    </>

  
  )
}

export default App
