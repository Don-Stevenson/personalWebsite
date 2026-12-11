"use client"
import { useState, useEffect } from "react"
import { LuCircleCheck, LuSend } from "react-icons/lu"
import Hero from "../components/Hero/Hero"
import Useform from "../UseForm"
import styles from "./ContactPage.module.css"
import { EmailError } from "../components/EmailError/EmailError"

const fields = {
  name: { id: "full-name", errorId: "full-name-error" },
  email: { id: "email", errorId: "email-error" },
  message: { id: "message", errorId: "message-error" },
}

const ContactPage = ({ title, children }) => {
  const {
    handleInputChange,
    handleFormSubmit,
    formState,
    validationErrors,
    isSending,
  } = Useform()

  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    let timer

    if (formState.emailSent === true) {
      setShowSuccess(true)

      timer = setTimeout(() => {
        setShowSuccess(false)
      }, 5000)
    } else if (formState.emailSent === false || formState.emailSent === null) {
      setShowSuccess(false)
    }

    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [formState.emailSent])

  // Shared a11y wiring: link each control to its error and flag it invalid.
  const fieldProps = name => ({
    id: fields[name].id,
    name,
    className: styles.formInput,
    value: formState[name],
    onChange: handleInputChange,
    required: true,
    "aria-invalid": validationErrors[name] ? true : undefined,
    "aria-describedby": fields[name].errorId,
  })

  return (
    <div className={styles.pageContainer}>
      <Hero title={title} />
      <div
        className={`container ${styles.contentWrapper} ${children ? styles.withAside : ""}`}
      >
        {children}
        <form className={styles.form} onSubmit={handleFormSubmit}>
          <div className={styles.formWrapper}>
            <label className={styles.label} htmlFor={fields.name.id}>
              Name
            </label>
            <input {...fieldProps("name")} type="text" autoComplete="name" />
            <EmailError
              id={fields.name.errorId}
              errorMsg={validationErrors.name}
            />
          </div>
          <div className={styles.formWrapper}>
            <label className={styles.label} htmlFor={fields.email.id}>
              Email
            </label>
            <input {...fieldProps("email")} type="email" autoComplete="email" />
            <EmailError
              id={fields.email.errorId}
              errorMsg={validationErrors.email}
            />
          </div>
          <div className={styles.formWrapper}>
            <label className={styles.label} htmlFor={fields.message.id}>
              Message
            </label>
            <textarea
              {...fieldProps("message")}
              className={`${styles.formInput} ${styles.textarea}`}
              rows={5}
            />
            <EmailError
              id={fields.message.errorId}
              errorMsg={validationErrors.message}
            />
          </div>
          <div className={styles.submittingWrapper}>
            <button
              className={styles.submitButton}
              type="submit"
              disabled={formState.isDisabled}
            >
              Send
              {isSending ? (
                <span className={styles.spinner} aria-hidden="true" />
              ) : (
                <LuSend className={styles.buttonIcon} aria-hidden="true" />
              )}
            </button>
            <div className={styles.status} role="status">
              {isSending && (
                <p className={styles.textLightGrey}>
                  Please allow up to 5 seconds for the message to send
                </p>
              )}
              {showSuccess && (
                <p className={styles.successMessage}>
                  <LuCircleCheck
                    className={styles.statusIcon}
                    aria-hidden="true"
                  />
                  Message Sent!
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactPage
