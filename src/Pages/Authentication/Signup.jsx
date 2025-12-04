import React from 'react';
import { useForm } from 'react-hook-form';
import useContextHook from '../../Components/CutomHooks/useContextHook';
import GoggleLogin from './GoggleLogin';
import { Link, useLocation, useNavigate } from 'react-router';
import axios from 'axios';
import useAxiosHook from '../../Components/CutomHooks/useAxiosHook';

// aikhane photo url ager moto kore newa hoi ni aikahne amader file akare newa hoi akhon amader device theke kono img dile oita to onno kaw dekve na . tai img ta k akjaigai store kore oikhan theke newa lagse. amra imgbb te store korsi. img db theke akta api de oita env file a rekhe then imgbb host link nia kaj kora hoise axios dia


const Signup = () => {
const axioshook =useAxiosHook()
  const location=useLocation()
    const navigate=useNavigate()

    const {registerUser,profileUpdate}=useContextHook()

    const {register,handleSubmit,formState: { errors }}=useForm()

const handlerRegister=(data)=>{
  console.log(data.name)
  const photo=data.photo[0]
    registerUser(data.email,data.password)
    
    .then(result=>{
        console.log(result.user)
        //store img and get url
        const profileData= new FormData()
        profileData.append('image',photo)
        //send photo to store and get url
        const image_api_url= `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host}`
        axios.post(image_api_url,profileData)
        .then(res=>{
          const imageUrl=res.data.data.url

// store user information
const userinfo={
  displayName:data.name,
  email:data.email,
  photoURL:imageUrl

}

axioshook.post('/users',userinfo)
.then(res=>{
  if(res.data.insertedId){
    console.log('user created')
  }
})
         
      // firebase profile update 
          const updateProfile={
            displayName:data.name ,
            photoURL:imageUrl
          }
    profileUpdate(updateProfile)
    .then(()=>{
        navigate(location.state||'/')
    })
    .catch(error=>{
      console.log(error.messsage)
    })

        })
    })
    .catch(error=>{
        console.log(error.message)
    })
    
}
// aikhane amra form ar input daisy ui theke nici but form ar kaj gulo reacat hook form theke kortese. aikhane validation required error message deaho no hosse. error message 2bave deakhno hosse

    return (
        <div className='ml-[100px] w-[300px]'>
         <form  onSubmit={handleSubmit(handlerRegister)}>
            <fieldset className="fieldset ">
          <label className="label">Name</label>
          <input type="text" className="input" {...register('name',
             {required:true})} 
             placeholder="Name" />

       {
        errors.name?.type==='required' && <p className='text-red-600'>Name is required</p>
       }
          <label className="label">Photo</label>
          
          <input type="file" className="file-input" {...register('photo',
             {required:true})} 
             placeholder="photo" />

       {
        errors.photo?.type==='required' && <p className='text-red-600'>Photo is required</p>
       }
          <label className="label">Email</label>
          <input type="email" className="input" {...register('email',
             {required:true})} 
             placeholder="Email" />

       {
        errors.email?.type==='required' && <p className='text-red-600'>Eamil is required</p>
       }


          <label className="label">Password</label>
          <input type="password" className="input" {...register('password',{required:true, minLength:6, pattern:/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/
})} placeholder="Password" />

     {
        errors.password?.type==='required' && <p className='text-red-600'>pasword is required</p>
       }
     {
        errors.password?.type==='minLength' && <p className='text-red-600'>pasword must be 6 character</p>
       }
     {
        errors.password?.type==='pattern' && <p className='text-red-600'>Password must include 1 uppercase, 1 number & 1 special character</p>
       }

{/*  error message beshi hole aibave dekhano jave
     <input
  type="password"
  className="input"
  {...register("password", {
    required: "Password is required",
    minLength: {
      value: 6,
      message: "Password must be at least 6 characters"
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/,
      message: "Password must include 1 uppercase, 1 number & 1 special character"
    }
  })}
  placeholder="Password"
/>
✅ Error show করা (React Hook Form থেকে)

jsx
Copy code
{errors.password && (
  <p className="text-red-500 text-sm">{errors.password.message}</p>
)} */}




          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Register</button>
          <p>Already have account please <Link to='/login' state={location.state }  className='text-blue-600 underline'>Login</Link> </p>
        </fieldset>
         </form>
         <GoggleLogin></GoggleLogin>
        </div>
    );
};

export default Signup;