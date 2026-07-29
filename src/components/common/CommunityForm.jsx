import { useState } from 'react'
import Button from './Button'

function CommunityForm({ fields, formLabel, submitLabel }) {
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function validate(formData) {
    return fields.reduce((validationErrors, field) => {
      const value = formData.get(field.name)?.trim() ?? ''

      if (field.required && !value) {
        validationErrors[field.name] = `${field.label} is required.`
      } else if (field.type === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) {
        validationErrors[field.name] = 'Enter a valid email address.'
      } else if (field.type === 'tel' && value && !/^[0-9+()\-\s]{7,}$/.test(value)) {
        validationErrors[field.name] = 'Enter a valid phone number.'
      }

      return validationErrors
    }, {})
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validate(new FormData(event.currentTarget))

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setIsSubmitted(false)
      return
    }

    event.currentTarget.reset()
    setErrors({})
    setIsSubmitted(true)
  }

  function handleFieldChange(fieldName) {
    if (errors[fieldName]) {
      setErrors((currentErrors) => ({ ...currentErrors, [fieldName]: undefined }))
    }
    setIsSubmitted(false)
  }

  function fieldClassName(fieldName, baseClassName) {
    return `${baseClassName} ${errors[fieldName] ? 'border-terracotta ring-2 ring-terracotta/20' : ''}`
  }

  return (
    <form aria-label={formLabel} className="space-y-5" noValidate onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.name}>
          <label className="mb-2 block text-sm font-semibold text-espresso" htmlFor={field.name}>
            {field.label}
          </label>
          {field.type === 'select' ? (
            <select
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              aria-invalid={Boolean(errors[field.name])}
              className={fieldClassName(field.name, 'min-h-12 w-full rounded-xl border border-cocoa/15 bg-white px-4 text-cocoa outline-none transition focus:border-terracotta focus:ring-2 focus:ring-caramel/30')}
              id={field.name}
              name={field.name}
              onChange={() => handleFieldChange(field.name)}
              required={field.required}
              autoComplete={field.autoComplete}
            >
              <option value="">Select an option</option>
              {field.options.map((option) => <option key={option}>{option}</option>)}
            </select>
          ) : field.type === 'textarea' ? (
            <textarea
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              aria-invalid={Boolean(errors[field.name])}
              className={fieldClassName(field.name, 'min-h-32 w-full resize-y rounded-xl border border-cocoa/15 bg-white px-4 py-3 text-cocoa outline-none transition focus:border-terracotta focus:ring-2 focus:ring-caramel/30')}
              id={field.name}
              name={field.name}
              onChange={() => handleFieldChange(field.name)}
              required={field.required}
              autoComplete={field.autoComplete}
            />
          ) : (
            <input
              aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
              aria-invalid={Boolean(errors[field.name])}
              className={fieldClassName(field.name, 'min-h-12 w-full rounded-xl border border-cocoa/15 bg-white px-4 text-cocoa outline-none transition focus:border-terracotta focus:ring-2 focus:ring-caramel/30')}
              id={field.name}
              name={field.name}
              onChange={() => handleFieldChange(field.name)}
              required={field.required}
              autoComplete={field.autoComplete}
              type={field.type}
            />
          )}
          {errors[field.name] && (
            <p className="mt-2 text-sm font-medium text-terracotta" id={`${field.name}-error`} role="alert">
              {errors[field.name]}
            </p>
          )}
        </div>
      ))}
      <Button type="submit">{submitLabel}</Button>
      {isSubmitted && (
        <p aria-live="polite" className="text-sm leading-6 text-terracotta">
          Thank you. Your message has been received. We&apos;ll be in touch soon.
        </p>
      )}
    </form>
  )
}

export default CommunityForm
