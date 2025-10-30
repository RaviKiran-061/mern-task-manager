import React from 'react'
import CommonForm from '../common-form'
import { signUpFormControls } from '@/config'
import { useForm } from 'react-hook-form'
import { callRegisterUserApi } from '@/services';
import {toast} from 'sonner';
import { useNavigate } from 'react-router-dom';


function Signup() {
  const navigate = useNavigate();

  const formData = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    }
  });


  async function handleSubmit(getData) {
    const data = await callRegisterUserApi(getData);

    if(data) {
      toast('User registered successfully.', {
        description: 'Welcome',
      });
      navigate('/tasks/list');
    } else {
      toast('Error', {
        description: 'OOPs!, Some error occured.',
      });
    }
  }

  return (
    <div>
      <CommonForm 
        form={formData}
        handleSubmit={handleSubmit}
        formControls={signUpFormControls}
        btnText={'Signup'}
      />
    </div>
  )
}

export default Signup