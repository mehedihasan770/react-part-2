import './App.css'
import Counter from './counter'
import Batsman from './batsman'

function App() {

  function dandleClick(){
    alert("i am click")
  }

  const hendleClick2 = () => {
    alert('ami 3 number')
  }

  const hendleAdd2 = (num) => {
    const newNum = num + 5;
    alert(newNum)
  }
 return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>

      <Counter></Counter>

      <button onClick={dandleClick}>Click me</button>

      <button onClick={hendleClick2}>Click me 2</button>

      <button onClick={() => hendleAdd2(2)}>Click me 2</button>
    </>
  )
}
export default App
