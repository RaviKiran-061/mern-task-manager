import Signin from '@/components/auth/signin';
import Signup from '@/components/auth/signup';
import CommonButton from '@/components/common-button';
import React, { useState } from 'react'

function AuthPage() {
  const [ isLoginView, setIsLoginView ] = useState(true);
  return (
    <div className='flex flex-auto flex-col min-h-screen h-full'>
      <div className="flex h-full flex-col justify-center items-center bg-white">
        <h3 className='text-3xl font-bold'>{isLoginView ? 'Sing-In Page' : 'Sing-Up Page'}</h3>
        <div className="mt-4">{isLoginView ? <Signin /> : <Signup />}</div>
        <div className="mt-5">
           <CommonButton 
              type={"button"}
              onClick={()=> setIsLoginView(!isLoginView)}
              buttonText={isLoginView ? 'Switch to Sing Up' : 'Switch to SingIn'}
            />
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
