import axios from 'axios';
import { useEffect, useState } from 'react';
import Card from './components/Card';

const App = () => {
  const [api, setapi] = useState([])
  async function getData() {

    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      setapi(response.data)
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(()=>{
    getData()
  },[])

  return (
    <div>
      <div className="contener flex gap-2 flex-wrap justify-center mt-2 px-1">
        {api.map((e)=>{
        return <Card data={e} />
        
      })}
      </div>
    </div>
  )
}

export default App
