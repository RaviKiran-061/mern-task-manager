import React from 'react'
import { useForm } from 'react-hook-form'
import CommonForm from '../common-form';
import { signInFormControls } from '@/config';
import { callLoginUserApi } from '@/services';
import { useNavigate } from 'react-router-dom';

const Signin = () => {

  const formData = useForm({
    defaultValues: {
      email: '',
      password: '',
    }
  });

  const navigate = useNavigate();

  async function handleSubmit (getData) {
    const data = await callLoginUserApi(getData);

    if(data?.success) navigate('/tasks/list');
  }


  return (
    <div>
      <CommonForm 
        btnText={'SingIn'}
        handleSubmit={handleSubmit}
        formControls={signInFormControls}
        form={formData}
      />
    </div>
  )
}

export default Signin