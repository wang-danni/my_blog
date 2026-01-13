import { LoginForm } from "@/pages/login/components/login-form"
export default function Login() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
      <LoginForm className="max-w-lg mx-auto" />
    </div>
  )
}
