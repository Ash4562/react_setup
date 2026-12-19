// import Child from "./components/Child";
// import Child from "./components/Child"

import Child from "./components/Child"

const App = ()=>{
let subject = ["react","nodeJs","tailwin"]
let info = {
  name : "ashish",
  email :"Ashish@gmail.com"

}
let data = [ "23" , "33" , info = {
  name : "ashish",
  email :"Ashish@gmail.com"

}]
// console.log("data",data[2].name);

return<>
{/* <div>
  <h1>Hello</h1>
  <h1>This is {subject[0]}</h1>
  <h1>This is {subject[1]}</h1>
  <h1>This is {subject[2]}</h1>
  <h1>I M {info.name}</h1>
  <h1>My email is {info.email}</h1>
  <h1>data {data[2].name}</h1>

</div> */}

{/* props */}
<div>
  <h1>App</h1>

  <Child info={info} subject={subject} />
</div>
</>
}
export default App
