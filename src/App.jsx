import './App.css'
import Counter from './counter'
import Batsman from './batsman'
import Users from './users'
import { Suspense } from 'react'
import Count2 from './button-count'
import Plants from './plants'


// const feachData = fetch('https://jsonplaceholder.typicode.com/users')
//   .then(res => res.json())


function App() {
  // function dandleClick(){
  //   alert("i am click")
  // }

  // const hendleClick2 = () => {
  //   alert('ami 3 number')
  // }

  // const hendleAdd2 = (num) => {
  //   const newNum = num + 5;
  //   alert(newNum)
  // }


  const feachData = fetch('https://openapi.programming-hero.com/api/plants').then(res => res.json())


 return (
    <>
    
  <Suspense fallback={<h4>loding.........</h4>}>
    <Plants feachData={feachData}></Plants>
  </Suspense>


    {/* <Count2></Count2> */}

      {/* <h3>Vite + React</h3> */}

      {/* <Suspense fallback={<h3>Loding aktu with koro...</h3>}>
        <Users feachData={feachData}></Users>
      </Suspense>

      <Batsman></Batsman>

      <Counter></Counter>

      <button onClick={dandleClick}>Click me</button>

      <button onClick={hendleClick2}>Click me 2</button>

      <button onClick={() => hendleAdd2(2)}>Click me 2</button> */}
    </>
  )
}
export default App
