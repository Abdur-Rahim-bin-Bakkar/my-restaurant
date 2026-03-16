import { useState } from 'react'
import './App.css'
import Container from './Components/Container'
import MyShop from './Components/MyShop'
function App() {
  const [firstLatter, setFirstLatter] = useState('')
  const [findByLatter, setFindByLatter] = useState('a')
  const [latterOrName, setLatterOrName] = useState(true)

  const [name, setName] = useState('')
  // console.log(name)
  const [findByName, setFindByName] = useState('Arrabiata')
  console.log(findByName)

  return (

    <>
      {/* <MyShop></MyShop> */}
      <div className="p-5 md:flex items-center gap-3">
        <div className=" flex gap-3">
          <input maxLength={1}  type="text" className='input' placeholder='search your food by name' name="" id="" onChange={(e)=>{
            setFirstLatter(e.target.value)
            e.defaultPrevented()
          }}  />
          <button className='btn btn-primary' onClick={()=>{
            setFindByLatter(firstLatter)
            setLatterOrName(true)
          }}>Search</button>
        </div>

        <div className=" flex gap-3 my-5">
          <input type="text" className='input' placeholder='search your food by Name' name="" id="" onChange={(e)=>{
            setName(e.target.value)
            e.defaultPrevented()
          }} />
          <button className='btn btn-primary' onClick={()=>{
            setFindByName(name)
            setLatterOrName(false)

          }}>Search</button>
        </div>
      </div>
      <Container latterOrName={latterOrName} latter={findByLatter} name={findByName}></Container>
    </>
  )
}

export default App
