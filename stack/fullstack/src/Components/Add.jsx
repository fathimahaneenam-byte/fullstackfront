import React, { useEffect, useState } from 'react'
import { Button, TextField } from '@mui/material'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router-dom'

const Add = () => {
  var [data, setdata] = useState({ name: "", age: "", department: "", year: "" })
  var navigate = useNavigate()
  var location = useLocation()
  console.log(location.state)
  
  const handleinput = (e) => {
    
    setdata({ ...data, [e.target.name]: e.target.value })
    console.log(data)
  }

  const handleadd = () => {

    if (location.state != null) {
      //update
      axios.put("http://localhost:3004/edit/" + location.state.val._id, data)
        .then((res) => {
          alert(res.data)
          navigate('/view')
        })
    }
    else {
      axios.post("http://localhost:3004/add", data)
        .then((res) => {
          alert(res.data)
          navigate('/view')
        })
    }
  }



  useEffect(() => {
    if (location.state != null)
    {
      setdata({...data,
        name: location.state.val.name,
        age: location.state.val.age,
        department: location.state.val.department,
        year: location.state.val.year,
      })
    }
  },[])
  return (
      <div>
          <h2>ADD STUDENT</h2>
      <TextField label="name" variant="outlined"
        name="name" value={data.name} onChange={handleinput} /><br /><br />
      

      <TextField label="age" variant="outlined"
        name="age" value={data.age} onChange={handleinput} /><br /><br />
      
      <TextField label="department" variant="outlined"
        name="department" value={data.department} onChange={handleinput} /><br /><br />
      
      <TextField label="year" variant="outlined"
        name="year" value={data.year} onChange={handleinput}/><br /><br />
          <Button variant="contained" onClick={handleadd}>submit</Button>
    </div>
  )
}

export default Add
