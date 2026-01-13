import type React from "react"

import { useState, useRef } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Camera, User } from "lucide-react"

export function ProfileSettings() {
  const [avatarUrl, setAvatarUrl] = useState<string>("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [bio, setBio] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ username, email, bio, avatarUrl })
  }

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <Card className="border-border">
        <CardHeader className="pb-6">
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your profile details and how others see you</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Avatar Upload Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative group">
                <Avatar className="size-24 border-2 border-border">
                  <AvatarImage src={avatarUrl || "/placeholder.svg"} alt="Profile picture" />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User className="size-10" />
                  </AvatarFallback>
                </Avatar>
                <button
                  type="button"
                  onClick={handleAvatarClick}
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Upload avatar"
                >
                  <Camera className="size-6 text-white" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Avatar file input"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-base font-medium">Profile Picture</Label>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Upload a photo to personalize your profile. Recommended size: 400x400px.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleAvatarClick}
                  className="mt-2 bg-transparent"
                >
                  Choose File
                </Button>
              </div>
            </div>

            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-base font-medium">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="max-w-md"
              />
              <p className="text-sm text-muted-foreground">
                This is how others will see your name across the platform.
              </p>
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-base font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="max-w-md"
              />
              <p className="text-sm text-muted-foreground">We'll use this email for important account notifications.</p>
            </div>

            {/* Bio Textarea */}
            <div className="space-y-2">
              <Label htmlFor="bio" className="text-base font-medium">
                Bio
              </Label>
              <Textarea
                id="bio"
                placeholder="Tell us a little about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="min-h-32 resize-none"
              />
              <p className="text-sm text-muted-foreground">
                Write a short introduction to appear on your profile. Maximum 500 characters.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
              <Button type="submit" className="sm:w-auto">
                Save Changes
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setUsername("")
                  setEmail("")
                  setBio("")
                  setAvatarUrl("")
                }}
                className="sm:w-auto"
              >
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
