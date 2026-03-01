"use client"

import { useCallback, useEffect, useState } from "react"
import { IoMdClose } from "react-icons/io"
import Button from "../navbar/Button"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: () => void
  title: string
  body: React.ReactElement
  footer?: React.ReactElement
  actionLabel: string
  disabled?: boolean
  secondaryAction?: () => void
  secondaryActionLabel?: string
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  title,
  body,
  footer,
  actionLabel,
  disabled,
  secondaryAction,
  secondaryActionLabel,
}) => {
  const [showModal, setShowModal] = useState(isOpen)

  useEffect(() => {
    setShowModal(isOpen)
  }, [isOpen])

  const handleClose = useCallback(() => {
    if (disabled) return

    setShowModal(false)
    setTimeout(onClose, 300)
  }, [disabled, onClose])

  const handleSubmit = useCallback(() => {
    if (disabled) return
    onSubmit()
  }, [disabled, onSubmit])

  const handleSecondaryAction = useCallback(() => {
    if (disabled || !secondaryAction) return
    secondaryAction()
  }, [disabled, secondaryAction])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-800/70 overflow-y-auto">
      <div className="relative w-full max-w-2xl mx-auto my-6">
        <div
          className={`relative bg-white rounded-lg shadow transition-transform duration-300 ${
            showModal ? "translate-y-0" : "translate-y-full"
          }`}
        >
          {/* HEADER */}
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-xl font-semibold">{title}</h3>
            <button
              onClick={handleClose}
              className="p-1 rounded-full hover:bg-gray-100 transition"
            >
              <IoMdClose size={18} />
            </button>
          </div>

          {/* BODY */}
          <div className="p-6">{body}</div>

          {/* FOOTER */}
          <div className="flex flex-col gap-3 p-6 border-t">
            <div className="flex items-center justify-between gap-2">
              {secondaryActionLabel && (
                <Button
                  label={secondaryActionLabel}
                  onClick={handleSecondaryAction}
                  disabled={disabled}
                  outline
                />
              )}

              <Button
                label={actionLabel}
                onClick={handleSubmit}
                disabled={disabled}
              />
            </div>

            {footer}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Modal