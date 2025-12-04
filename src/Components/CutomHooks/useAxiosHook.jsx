import axios from 'axios';
import React, { useEffect } from 'react';
import useContextHook from './useContextHook';
import { useNavigate } from 'react-router';

const axioinstance = axios.create({
  baseURL: 'http://localhost:3000',

});


const useAxiosHook = () => {
  const {user,logOut,}=useContextHook()
  const navigate=useNavigate()

  useEffect(()=>{
// request intercept
  const requestinterceptor=  axioinstance.interceptors.request.use(confiq=>{
    confiq.headers.Authorization=`Bearer ${user?.accessToken}`

      return confiq
    })
// response intercept
 const resinterceptor=axioinstance.interceptors.response.use((response)=>{
  return response
 },(error)=>{
  console.log(error)

const statuscode=error.response.status
if(statuscode===401 || statuscode===403){
logOut()
.then(()=>{
  navigate('/login')
})
}


  return Promise.reject(error)
 })


    return()=>{
      axioinstance.interceptors.request.eject(requestinterceptor)
      axioinstance.interceptors.response.eject(resinterceptor)
    }


  },[user,logOut,navigate])



    return axioinstance
};

export default useAxiosHook;