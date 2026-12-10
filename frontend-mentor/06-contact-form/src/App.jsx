import { useState } from 'react'
import successIcon from '../contact-form-main/assets/images/icon-success-check.svg'

const emptyForm = {
  firstName: '',
  lastName: '',
  email: '',
  messageBox: '',
  consentInput: false,
  queryTypeInput: '',
}

function App() {
  const [userInputs, setUserInputs] = useState(emptyForm)
  const [isSuccess, setIsSuccess] = useState(false)

  const [inputErrors, setInputErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    messageBox: '',
    consentInput: '',
    queryTypeInput: '',
  })

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setUserInputs((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

    setInputErrors((prev) => ({
      ...prev,
      [name]: '',
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const newErrors = {}

    const textInputs = ['firstName', 'lastName', 'messageBox', 'email']

    for (const key of textInputs) {
      if (userInputs[key].trim() === '') {
        newErrors[key] = 'This field is required'
      }
    }

    if (!userInputs.queryTypeInput) {
      newErrors.queryTypeInput = 'Please select a query type'
    }

    if (!userInputs.consentInput) {
      newErrors.consentInput = 'To submit this form, please consent to being contacted'
    }

    if (!userInputs.email.includes('@') && !newErrors.email) {
      newErrors.email = 'Please enter a valid email address'
    }

    setInputErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      return
    }

    setIsSuccess(true)
    setTimeout(() => setIsSuccess(false), 3000)
    setUserInputs(emptyForm)
  }

  return (
    <main className="bg-brand-green-light flex min-h-dvh items-center justify-center p-4">
      <div className="bg-brand-white w-full max-w-184 rounded-2xl p-6 md:p-10">
        <h1 className="text-brand-grey-dark mb-6 text-3xl font-bold">Contact Us</h1>

        <form action="" className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
          {isSuccess && (
            <div
              role="status"
              className="bg-brand-grey-dark text-brand-white fixed top-6 left-1/2 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 flex-col gap-2 rounded-xl p-5 shadow-lg"
            >
              <p className="flex items-center gap-2 font-bold">
                <img src={successIcon} alt="" />
                Message Sent!
              </p>
              <p className="text-sm">Thanks for completing the form. We'll be in touch soon!</p>
            </div>
          )}
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="f-name-input" className="text-brand-grey-dark">
                First Name <span aria-hidden="true" className="text-brand-green">*</span>
              </label>
              <input
                name="firstName"
                value={userInputs.firstName}
                onChange={handleChange}
                type="text"
                id="f-name-input"
                className="border-brand-grey-muted hover:border-brand-green focus:border-brand-green aria-invalid:border-brand-red rounded-lg border px-4 py-3 focus:outline-none"
                aria-describedby={inputErrors.firstName ? 'first-name-error' : undefined}
                aria-invalid={!!inputErrors.firstName}
                aria-required="true"
              />
              {inputErrors.firstName && (
                <p id="first-name-error" role="alert" className="text-brand-red italic">
                  {inputErrors.firstName}
                </p>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="l-name-input" className="text-brand-grey-dark">
                Last Name <span aria-hidden="true" className="text-brand-green">*</span>
              </label>
              <input
                name="lastName"
                value={userInputs.lastName}
                onChange={handleChange}
                type="text"
                id="l-name-input"
                className="border-brand-grey-muted hover:border-brand-green focus:border-brand-green aria-invalid:border-brand-red rounded-lg border px-4 py-3 focus:outline-none"
                aria-describedby={inputErrors.lastName ? 'last-name-error' : undefined}
                aria-invalid={!!inputErrors.lastName}
                aria-required="true"
              />
              {inputErrors.lastName && (
                <p id="last-name-error" role="alert" className="text-brand-red italic">
                  {inputErrors.lastName}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email-input" className="text-brand-grey-dark">
              Email Address <span aria-hidden="true" className="text-brand-green">*</span>
            </label>
            <input
              name="email"
              value={userInputs.email}
              onChange={handleChange}
              type="email"
              id="email-input"
              className="border-brand-grey-muted hover:border-brand-green focus:border-brand-green aria-invalid:border-brand-red rounded-lg border px-4 py-3 focus:outline-none"
              aria-describedby={inputErrors.email ? 'email-error' : undefined}
              aria-invalid={!!inputErrors.email}
              aria-required="true"
            />
            {inputErrors.email && (
              <p id="email-error" role="alert" className="text-brand-red italic">
                {inputErrors.email}
              </p>
            )}
          </div>

          <fieldset
            role="radiogroup"
            aria-required="true"
            className="flex flex-col gap-4 md:flex-row"
            aria-describedby={inputErrors.queryTypeInput ? 'query-type-error' : undefined}
          >
            <legend className="text-brand-grey-dark mb-2">Query Type <span aria-hidden="true" className="text-brand-green">*</span></legend>

            <div className="border-brand-grey-muted hover:border-brand-green focus-within:border-brand-green has-checked:bg-brand-green-light flex cursor-pointer items-center gap-4 rounded-lg border px-6 py-3 md:flex-1">
              <input
                type="radio"
                name="queryTypeInput"
                onChange={handleChange}
                checked={userInputs.queryTypeInput === 'general'}
                value="general"
                id="general-query-input"
                aria-invalid={!!inputErrors.queryTypeInput}
                className="border-brand-grey-muted size-5 shrink-0 cursor-pointer appearance-none rounded-full border bg-contain bg-center bg-no-repeat checked:border-transparent checked:bg-[url(../contact-form-main/assets/images/icon-radio-selected.svg)]"
              />
              <label htmlFor="general-query-input" className="text-brand-grey-dark">
                General Enquiry
              </label>
            </div>

            <div className="border-brand-grey-muted hover:border-brand-green focus-within:border-brand-green has-checked:bg-brand-green-light flex cursor-pointer items-center gap-4 rounded-lg border px-6 py-3 md:flex-1">
              <input
                type="radio"
                name="queryTypeInput"
                onChange={handleChange}
                checked={userInputs.queryTypeInput === 'support'}
                value="support"
                id="support-query-input"
                aria-invalid={!!inputErrors.queryTypeInput}
                className="border-brand-grey-muted size-5 shrink-0 cursor-pointer appearance-none rounded-full border bg-contain bg-center bg-no-repeat checked:border-transparent checked:bg-[url(../contact-form-main/assets/images/icon-radio-selected.svg)]"
              />
              <label htmlFor="support-query-input" className="text-brand-grey-dark">
                Support Request
              </label>
            </div>
          </fieldset>
          {inputErrors.queryTypeInput && (
            <p id="query-type-error" role="alert" className="text-brand-red italic">
              {inputErrors.queryTypeInput}
            </p>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="message-box" className="text-brand-grey-dark">
              Message <span aria-hidden="true" className="text-brand-green">*</span>
            </label>
            <textarea
              name="messageBox"
              value={userInputs.messageBox}
              onChange={handleChange}
              id="message-box"
              className="border-brand-grey-muted hover:border-brand-green focus:border-brand-green aria-invalid:border-brand-red h-60 rounded-lg border px-4 py-3 focus:outline-none md:h-26"
              aria-describedby={inputErrors.messageBox ? 'message-error' : undefined}
              aria-invalid={!!inputErrors.messageBox}
              aria-required="true"
            ></textarea>
            {inputErrors.messageBox && (
              <p id="message-error" role="alert" className="text-brand-red italic">
                {inputErrors.messageBox}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              checked={userInputs.consentInput}
              onChange={handleChange}
              name="consentInput"
              id="consent-input"
              className="border-brand-grey-muted size-4.5 shrink-0 cursor-pointer appearance-none rounded-sm border bg-contain bg-center bg-no-repeat checked:border-transparent checked:bg-[url(../contact-form-main/assets/images/icon-checkbox-check.svg)]"
              aria-describedby={inputErrors.consentInput ? 'consent-error' : undefined}
              aria-invalid={!!inputErrors.consentInput}
              aria-required="true"
            />
            <label htmlFor="consent-input" className="text-brand-grey-dark">
              I consent to being contacted by the team <span aria-hidden="true" className="text-brand-green">*</span>
            </label>
          </div>
          {inputErrors.consentInput && (
            <p id="consent-error" role="alert" className="text-brand-red italic">
              {inputErrors.consentInput}
            </p>
          )}

          <button
            type="submit"
            className="bg-brand-green hover:bg-brand-green-dark text-brand-white focus-visible:outline-brand-green cursor-pointer rounded-lg py-4 font-bold focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Submit
          </button>
        </form>
      </div>
    </main>
  )
}

export default App

/* // Same handler WITHOUT destructuring (for reference)
  function handleChange(event) {
    // Pull each detail out of event.target one by one
    const name = event.target.name // which field was touched, e.g. "consentInput"
    const type = event.target.type // what kind of input it is, e.g. "checkbox"
    const value = event.target.value // the typed text (always "on" for a checkbox)
    const checked = event.target.checked // true/false, only meaningful for a checkbox

    // Decide what to save: ticked/unticked for a checkbox, typed text for everything else
    let newValue
    if (type === 'checkbox') {
      newValue = checked
    } else {
      newValue = value
    }

    // Copy the old state, then overwrite just the one field that was touched
    setUserInputs((prev) => ({
      ...prev,
      [name]: newValue,
    }))
  }*/
