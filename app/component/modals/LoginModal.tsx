'use client'

import axios from "axios"
import { useCallback, useState } from "react"
import { FieldValues, SubmitHandler, useForm } from "react-hook-form"
import useRegisterModal from "@/app/hooks/useRegisterModal"
import Modal from "./Modal"
import Heading from "../Heading"
import Input from "../inputs/Input"
import toast from "react-hot-toast"
import Button from "../navbar/Button"
import { FcGoogle } from "react-icons/fc"
import { AiFillGithub } from "react-icons/ai"
import useLoginModal from "@/app/hooks/useLoginModal"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

const LoginModal = () => {
  const registerModal = useRegisterModal()
  const loginModal = useLoginModal()
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FieldValues>({
    defaultValues: {
      email: "",
      password: ""
    }
  })
  const toggle=useCallback(()=>{
    loginModal.onClose()
    registerModal.onOpen()
  },[loginModal,registerModal])

  const bodyContent = (
    <div className="flex flex-col gap-2 mt-3">
      <Heading title="Welcome back" subtitle="login to your account" />
      <Input
        id="email"
        label="email"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />
      <Input
        id="password"
        label="password"
        type="password"
        disabled={isLoading}
        register={register}
        errors={errors}
        required
      />
    </div>
  )

  const footerContent = (
    <div className="flex flex-col gap-4 mt-3">
      <Button onClick={() => {signIn("google")}} outline label="continue with google" Icon={FcGoogle} />
      <Button onClick={() => {signIn("github")}} outline label="continue with github" Icon={AiFillGithub} />
      <div className="text-neutral-500 text-center mt-4 font-light">
        <div className="justify-center flex flex-row items-center gap-2">
          <div>First time using airbnb?</div>
          <div
            className="text-neutral-500 font-light cursor-pointer hover:underline"
            onClick={toggle}
          >
            Create an account
          </div>
        </div>
      </div>
    </div>
  )

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    setIsLoading(true)

    signIn("credentials", {
      ...data,
      redirect: false,
    }).then((callback) => {
      setIsLoading(false)

      if (callback?.ok) {
        toast.success("logged in")
        loginModal.onClose()
        router.refresh()
      }

      if (callback?.error) {
        toast.error(callback.error)
      }
    })
  }

  return (
    <Modal
      body={bodyContent}
      footer={footerContent}
      disabled={isLoading}
      isOpen={loginModal.isOpen}
      title="Login"
      actionLabel="continue"
      onClose={loginModal.onClose}
      onSubmit={handleSubmit(onSubmit)}
    />
  )
}

export default LoginModal