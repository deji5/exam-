import React, {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom'
import StateCard from './StateCard'

function Dashboard(){
      const [states, setStates] = useState([])
      const [loading, setLoading] =  useState(true)
      const [error, setError] = useState(null)
      const navigate = useNavigate()
    useEffect(() => {
        const fetchStates = async () => { 
            try{
                const res = await fetch("http://127.0.0.1:8000/api/States",)
                if(!res.ok) {
                    throw new Error("faill to get data");
                } 
                const data = await res.json();
                setStates(data);
                } catch (err) {
                    setError(err.message);
                } finally {
                    setLoading(false)
                }
            };
            fetchStates();
        });
    
            const logout = ()=> {
            sessionStorage.removeItem('user')
            navigate('/login')
            }

           
            if (loading) return <p>loding</p>;
            if (error) return <p>Error:{error}</p>;

    return (
        <div className='container'>
          <div className='topbar'>
            <h2>States Dashboard</h2>
            <div>
              <button onClick={logout}>Logout</button>
            </div>
          </div>
          {error && <p className='error'>{error}</p>}
          <div className='grid'>
            {states.map(s => <StateCard key={s.id} state={s} />)}
          </div>
        </div>
      )
    }
    
export default Dashboard;