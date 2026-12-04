'use server';
import { LoginType, RegisterValues } from "../schemas/auth.schema";

export async function UserRegister(data: RegisterValues) {



  const response = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      password: data.password,
      rePassword: data.confirmPassword,
      phone: data.phone,


    }),
  });

  const result = await response.json();
  return response.ok;
}

// export async function UserLogin(data: LoginType) {
//   const response = await fetch("https://routemisr.com", {
//     method: "POST",
//     headers: { "content-type": "application/json" },
//     body: JSON.stringify({
//       email: data.email,
//       password: data.password,
//     }),
//   });

//   const result = await response.json();
//   return { ok: response.ok, result };
// }
