import React,{useState,useEffect} from 'react'
const Datafetcher =()=>{
    const [data,setData] = useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/todos")
        .then((res) => res.json())
        .then((data) => setData(data))
        
    },[])
    return(
      <div>
      <h1>API - FETCH</h1>
      <ul>
      {data.map((post) =>(
        <li key={post.id}>{post.title}</li>
      ))}
      </ul>
      </div>
)

}
export default Datafetcher