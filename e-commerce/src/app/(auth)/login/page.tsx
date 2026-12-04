"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { FaFacebookF, FaCheckCircle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { toast } from "sonner"
import {useRouter} from 'next/navigation'
import { LoginSchema, LoginType } from "@/schemas/auth.schema";
import { signIn } from "next-auth/react";






export default function Login() {

const router = useRouter()

  const { control, handleSubmit } = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
     
      email: "",
      password: "",
     
     
      
    },
  });


 

  async function onSubmit(data: LoginType) {
   


const resp=await signIn('credentials',{...data,redirect:false,callbackUrl:'/'})
 

  if(resp?.ok ){
  toast.success("You Logged In Successfully.",{duration : 3000,position:'top-center'})
  setTimeout(()=>{
   router.push('/')
  },2000)

}else{
    toast.error(resp?.error || "You couldn't log in successfully.",{duration : 3000,position:'top-center'})

  }
  }

  

  return (
    <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 py-10 md:grid-cols-[1fr_1fr] md:gap-10 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl font-bold text-slate-900">Welcome Back To <span className="text-green-600">FreshCart</span></h1>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">Sign in to continue your fresh shopping experience.</p>

      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-7">
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Welcome Back!</h2>
          <p className="mt-1 text-sm text-slate-500">Sign in to continue your fresh shopping experience.</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 text-sm hover:bg-slate-50"><FcGoogle />Google</button>
          <button type="button" className="flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 text-sm hover:bg-slate-50"><FaFacebookF className="text-blue-600" />Facebook</button>
        </div>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" />or<span className="h-px flex-1 bg-slate-200" /></div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
          

          <div>
            <label htmlFor="register-email" className="mb-1 block text-xs font-medium text-slate-700">Email*</label>
            <Controller name="email" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-email" type="email" placeholder="Enter Your Email" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />
          </div>


          <div>
<div className="mb-1 flex items-center justify-between">
  <label htmlFor="register-password" className="block text-xs font-medium text-slate-700">
    Password*
  </label>
  <a href="/forgot-password" className="text-xs font-medium text-green-600 hover:underline">
    Forgot Password?
  </a>
</div>
            <Controller name="password" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-password" type="password" placeholder="Enter your password" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />

          </div>

         

          

          <Button type="submit" className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-green-600 text-sm font-semibold text-white transition hover:bg-green-700"><FaCheckCircle />Sign In</Button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">New to FreshCart? <a href="/register" className="font-semibold text-green-700 hover:underline">Create an account</a></p>
      </section>
    </main>
  );
}
