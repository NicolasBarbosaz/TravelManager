'use client';
import { Plane, Eye, EyeOff } from 'lucide-react';

import { useState } from 'react';



export default function Login() {

    const [passwordVisible, setPasswordVisible] = useState(false);
    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };


    return (
        <main className="bg-gray-100  flex items-center justify-center h-screen">
            <div className="bg-white shadow-md rounded-md p-4 space-y-4 w-1/2 max-w-md">
                <section className=" flex gap-2 justify-center text-center  ">
                    <Plane size={32} className='text-indigo-600 mt-0.5'/>
                    <h1        className="  justify-center text-2xl font-bold text-indigo-600 ">Travel Manager</h1>

                </section>
                    <p className=' justify-center flex  mb-20 '>faça login para continuar</p>


                <div >
                    <label className=" text-sm text-gray-800 mb-1 block" htmlFor="email">Email:</label>


                    <input  placeholder='Seu@email.com'   className="bg-white w-full border border-gray-300 focus:border-blue-500 rounded-sm px-3 py-2 text-gray-800 placeholder-gray-300 focus:outline-none" type="text" />
                    
                   

                    <label className=" text-sm text-gray-800 mb-1 block " htmlFor="password">Password:</label>


                  <div className='relative'>

                    <input  
                    placeholder='Digite sua senha'  
                    className="bg-white w-full border border-gray-300 focus:border-blue-500 rounded-sm px-3 py-2 text-gray-800 placeholder-gray-300 focus:outline-none" 
                    type={passwordVisible ? 'text' : 'password'} />


                     <button
                       type='button'
                       onClick={togglePasswordVisibility}
                       className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700'                     
                     >
                        {passwordVisible ? (
                            <Eye size={20} />
                        ): (
                            <EyeOff size={20} />
                        )}
                      
                     </button>



                  </div>
                    


                </div>

                <a className='    text-lg text-blue-500 '    href="/forgot-password">Esqueceu a senha?</a>
                <button className="mt-4 w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded inline-block">Entrar</button>
                <p>nao tem conta? <a href="/register">Cadastre-se</a></p>

            </div >

        </main>
    )
}
