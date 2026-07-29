export const contactFields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: false },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
]

export const volunteerFields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  {
    name: 'interest',
    label: 'Area of Interest',
    type: 'select',
    options: ['Food Support', 'Youth Programs', 'Senior Support', 'Community Events', 'Other'],
    required: true,
  },
  { name: 'message', label: 'Message', type: 'textarea', required: false },
]
