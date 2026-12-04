"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FaFacebookF, FaStar, FaTruck, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { UserRegister } from "@/actions/auth.action";
import { toast } from "sonner"
import {useRouter} from 'next/navigation'
import { RegisterSchema,RegisterValues } from "@/schemas/auth.schema";






export default function RegisterForm() {

const router = useRouter()

  const { control, handleSubmit, watch } = useForm<RegisterValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      agreeToTerms: false,
    },
  });

  const password = watch("password", "");
  const passwordStrength = password.length < 8
   ? "Weak"
    : /(?=.*[A-Z])(?=.*\d)/.test(password) 
    ? "Strong"
     : "Medium";

  async function onSubmit(data: RegisterValues) {
   
  const isRegistered=await UserRegister(data)

  if(isRegistered){
  toast.success("Account has been created.",{duration : 3000,position:'top-center'})
  setTimeout(()=>{
router.push('/login')
  },3000)

}else{
    toast.error("Account hasn't been created.",{duration : 3000,position:'top-center'})

  }
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 py-10 md:grid-cols-[1fr_1fr] md:gap-10 lg:px-8 lg:py-14">
      <section className="flex flex-col justify-center">
        <h1 className="text-3xl font-bold text-slate-900">Welcome to <span className="text-green-600">FreshCart</span></h1>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>

        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-100 text-green-600"><FaCheckCircle /></span>
            <div><h2 className="text-sm font-semibold text-slate-800">Premium Quality</h2><p className="text-xs text-slate-500">Premium quality products sourced from trusted suppliers.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-100 text-green-600"><FaTruck /></span>
            <div><h2 className="text-sm font-semibold text-slate-800">Fast Delivery</h2><p className="text-xs text-slate-500">Same-day delivery available in most areas.</p></div>
          </div>
          <div className="flex items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-green-100 text-green-600"><FaShieldAlt /></span>
            <div><h2 className="text-sm font-semibold text-slate-800">Secure Shopping</h2><p className="text-xs text-slate-500">Your data and payments are completely secure.</p></div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-green-100 font-semibold text-green-700">SJ</div>
            <div><p className="text-sm font-semibold text-slate-800">Sarah Johnson</p><div className="flex text-xs text-amber-400" aria-label="5 out of 5 stars"><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></div></div>
          </div>
          <p className="mt-3 text-xs italic leading-5 text-slate-600">“FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!”</p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-7">
        <div className="mb-5 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Create Your Account</h2>
          <p className="mt-1 text-sm text-slate-500">Start your fresh journey with us today</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 text-sm hover:bg-slate-50"><FcGoogle />Google</button>
          <button type="button" className="flex h-10 items-center justify-center gap-2 rounded-md border border-slate-200 text-sm hover:bg-slate-50"><FaFacebookF className="text-blue-600" />Facebook</button>
        </div>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200" />or<span className="h-px flex-1 bg-slate-200" /></div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
          <div>
            <label htmlFor="register-name" className="mb-1 block text-xs font-medium text-slate-700">Name*</label>
            <Controller name="name" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-name" placeholder="Ali" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />
          </div>

          <div>
            <label htmlFor="register-email" className="mb-1 block text-xs font-medium text-slate-700">Email*</label>
            <Controller name="email" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-email" type="email" placeholder="ali@example.com" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />
          </div>

          <div>
            <label htmlFor="register-password" className="mb-1 block text-xs font-medium text-slate-700">Password*</label>
            <Controller name="password" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-password" type="password" placeholder="Create a strong password" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />
            <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-slate-500"><span>Must be at least 8 characters with numbers and symbols</span><span className="shrink-0">{password ? passwordStrength : "Weak"}</span></div>
          </div>

          <div>
            <label htmlFor="register-confirm-password" className="mb-1 block text-xs font-medium text-slate-700">Confirm Password*</label>
            <Controller name="confirmPassword" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-confirm-password" type="password" placeholder="Confirm your password" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />
          </div>

          <div>
            <label htmlFor="register-phone" className="mb-1 block text-xs font-medium text-slate-700">Phone Number*</label>
            <Controller name="phone" control={control} render={({ field, fieldState }) => <><Input {...field} id="register-phone" type="tel" placeholder="+20 10 1234 5678" aria-invalid={fieldState.invalid} />{fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}</>} />
          </div>

          <div>
            <Controller name="agreeToTerms" control={control} render={({ field, fieldState }) => <>
              <label className="flex items-start gap-2 text-xs leading-5 text-slate-600">
                <input ref={field.ref} name={field.name} onBlur={field.onBlur} type="checkbox" checked={field.value} onChange={(event) => field.onChange(event.target.checked)} className="mt-1 accent-green-600" />
                <span>I agree to the <a href="/terms" className="text-green-700 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-green-700 hover:underline">Privacy Policy</a>.</span>
              </label>
              {fieldState.error && <p className="mt-1 text-xs text-red-600">{fieldState.error.message}</p>}
            </>} />
          </div>

          <Button type="submit" className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-green-600 text-sm font-semibold text-white transition hover:bg-green-700"><FaCheckCircle />Create My Account</Button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">Already have an account? <a href="/login" className="font-semibold text-green-700 hover:underline">Sign In</a></p>
      </section>
    </main>
  );
}
