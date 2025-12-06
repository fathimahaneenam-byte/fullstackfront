import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const View = () => {
    var [user, setUser] = useState([])
    var navigate=useNavigate()
    
    axios.get("http://localhost:3004/view")
        .then((res)=> {
            console.log(res.data)
            setUser(res.data)
        })
    
    
    const del = (id) => {
        console.log(id)
        axios.delete("http://localhost:3004/remove/" + id)
            .then((res) => {
            alert(res.data)
            })
    }
        
        
    const handleupdate = (val) => {
            navigate("/add",{state: {val}})
             
         
        }


    
    
  return (
    <div>
          <TableContainer>
              <Table>
                  <TableHead>
                      <TableRow>
                          <TableCell>name</TableCell>
                          <TableCell >age</TableCell>
                          <TableCell>department</TableCell>
                          <TableCell>year</TableCell>
                      </TableRow>
                  </TableHead>
                  <TableBody>
                      {user.map((val) => {
                          return(

                              < TableRow>
                                  <TableCell>{ val.name}</TableCell>
                                  <TableCell>{ val.age}</TableCell>
                                  <TableCell>{ val.department}</TableCell>
                                  <TableCell>{val.year}</TableCell>
                                  <Button variant='contained' onClick={() => { del(val._id) }}>delete</Button>
                                  <Button variant='contained' onClick={() => { handleupdate(val)}}>update</Button>
                              </TableRow>
                          )
                      })}

                  </TableBody>

              </Table>
          </TableContainer>
    </div>
  )
}

export default View
