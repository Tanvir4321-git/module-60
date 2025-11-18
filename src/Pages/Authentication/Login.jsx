import React from 'react';
import { useForm } from 'react-hook-form';
import useContextHook from '../../Components/CutomHooks/useContextHook';
import GoggleLogin from './GoggleLogin';
import { Link, useLocation, useNavigate } from 'react-router';

const Login = () => {
    const {login}=useContextHook()

    const {register,handleSubmit ,formState: { errors }}=useForm()
    const location=useLocation()
    const navigate=useNavigate()

    const handleSignin=(data)=>{

         
        login(data.email,data.password)
        .then(data=>{
            navigate(location.state || '/')
            console.log(data.user)
        })
    .catch(error=>{
        console.log(error.message)
    })

    }

    return (
        <div>
         <form onSubmit={handleSubmit(handleSignin)} >
            <fieldset className="fieldset ml-[100px] w-[300px]">
          <label className="label">Email</label>
          <input type="email" className="input" {...register('email',{required:true})} placeholder="Email" />

{
    errors.email?.type==='required' && <p className='text-red-600'> please input email</p>
}

          <label className="label">Password</label>
          <input type="password" className="input" {...register('password',{required:true,minLength:6})} placeholder="Password" />

           {
            errors.password?.type==='required' && <p className='text-red-600'> please input pass</p>
           }

           {
            errors.password?.type==='minLength' && <p className='text-red-600'> please input 6 character pass</p>
           }
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <p>Don't have account please <Link state={location.state } to='/signup' className='text-blue-600 underline'>Register</Link> </p>
        </fieldset>
         </form>
         <GoggleLogin></GoggleLogin>
        </div>
    );
};

export default Login;