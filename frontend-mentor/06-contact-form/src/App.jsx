import { useState } from 'react'

function App() {
  const [userInputs, setUserInputs] = useState({
    firstName: '',
    lastName: '',
    email: '',
    messageBox: '',
    consentInput: false,
    queryTypeInput: '',
  })

  const [inputErrors, setInputErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    messageBox: '',
    consentInput: '',
    queryTypeInput: '',
  })

  /* // Before adding for the CheckBoX
  function handleChange(event) {
    setUserInputs((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }))
    console.log(event.target.value, event.target.checked)
  }*/

  function handleChange(event) {
    const { name, type, value, checked } = event.target
    setUserInputs((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))

    console.log(name, type, value, checked)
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

    console.log(userInputs)
  }

  return (
    <main className="bg-brand-green-light flex min-h-dvh items-center justify-center p-4">
      <div className="bg-brand-white w-full max-w-184 rounded-2xl p-6 md:p-10">
        <h1 className="text-brand-grey-dark mb-6 text-3xl font-bold">Contact Us</h1>

        <form action="" className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="f-name-input" className="text-brand-grey-dark">
                First Name *
              </label>
              <input
                name="firstName"
                value={userInputs.firstName}
                onChange={handleChange}
                type="text"
                id="f-name-input"
                className="border-brand-green rounded-lg border px-4 py-3"
              />
              {inputErrors.firstName && (
                <p className="text-brand-red italic">{inputErrors.firstName}</p>
              )}
            </div>

            <div className="flex flex-1 flex-col gap-2">
              <label htmlFor="l-name-input" className="text-brand-grey-dark">
                Last Name *
              </label>
              <input
                name="lastName"
                value={userInputs.lastName}
                onChange={handleChange}
                type="text"
                id="l-name-input"
                className="border-brand-green rounded-lg border px-4 py-3"
              />
              {inputErrors.lastName && (
                <p className="text-brand-red italic">{inputErrors.lastName}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email-input" className="text-brand-grey-dark">
              Email Address *
            </label>
            <input
              name="email"
              value={userInputs.email}
              onChange={handleChange}
              type="email"
              id="email-input"
              className="border-brand-green rounded-lg border px-4 py-3"
            />
            {inputErrors.email && <p className="text-brand-red italic">{inputErrors.email}</p>}
          </div>

          <fieldset className="flex flex-col gap-4 md:flex-row">
            <legend className="text-brand-grey-dark mb-2">Query Type *</legend>

            <div className="border-brand-green flex items-center gap-4 rounded-lg border px-6 py-3 md:flex-1">
              <input
                type="radio"
                name="queryTypeInput"
                onChange={handleChange}
                checked={userInputs.queryTypeInput === 'general'}
                value="general"
                id="general-query-input"
                className="accent-brand-green"
              />
              <label htmlFor="general-query-input" className="text-brand-grey-dark">
                General Enquiry
              </label>
            </div>

            <div className="border-brand-green flex items-center gap-4 rounded-lg border px-6 py-3 md:flex-1">
              <input
                type="radio"
                name="queryTypeInput"
                onChange={handleChange}
                checked={userInputs.queryTypeInput === 'support'}
                value="support"
                id="support-query-input"
                className="accent-brand-green"
              />
              <label htmlFor="support-query-input" className="text-brand-grey-dark">
                Support Request
              </label>
            </div>
          </fieldset>
          {inputErrors.queryTypeInput && (
            <p className="text-brand-red italic">{inputErrors.queryTypeInput}</p>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="message-box" className="text-brand-grey-dark">
              Message *
            </label>
            <textarea
              name="messageBox"
              value={userInputs.messageBox}
              onChange={handleChange}
              id="message-box"
              className="border-brand-green h-26 rounded-lg border px-4 py-3"
            ></textarea>
            {inputErrors.messageBox && (
              <p className="text-brand-red italic">{inputErrors.messageBox}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              checked={userInputs.consentInput}
              onChange={handleChange}
              name="consentInput"
              id="consent-input"
              className="border-brand-green accent-brand-green border"
            />
            <label htmlFor="consent-input" className="text-brand-grey-dark">
              I consent to being contacted by the team *
            </label>
          </div>
          {inputErrors.consentInput && (
            <p className="text-brand-red block italic">{inputErrors.consentInput}</p>
          )}

          <button
            type="submit"
            className="bg-brand-green text-brand-white rounded-lg py-4 font-bold"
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
