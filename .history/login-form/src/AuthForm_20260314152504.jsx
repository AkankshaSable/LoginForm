import React from 'react'


export default function AuthForm(){
  const [isLogin,setLogin]=useSate(true);
  return(
    <div className='container'>
      <div className='form-container'>
        <div className='form-toggle'>
          <button clasName={isLogin ?'active':""}>Login</button>
          <button className={!isLogin ? 'active':}>Sign</button>
        </div>
      </div>
     < AuthForm/>
    </div>
  )
}