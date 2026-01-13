import { SignupForm } from "@/pages/register/components/signup-form"

export default function SignupPage() {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-4">
      <SignupForm className="max-w-lg mx-auto" />
    </div>
  )
}
