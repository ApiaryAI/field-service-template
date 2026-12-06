/* Enquiry form wording for the placeholder business, and the email it writes.
   Kept apart from content/copy.ts because the form runs in the browser. */

export const enquiry = {
  noteDirect: 'Send your enquiry directly to the team. If it is urgent, phone us.',
  noteEmail: 'Prepare an email to send from your own email app, or call the team.',
  locationLabel: 'Suburb or address',
  locationEmailLabel: 'Location',
  /** One extra question with a fixed list of answers, such as the kind of property or equipment.
      An empty `equipmentTypes` list removes the question from the form and the email. */
  equipmentLabel: 'Type of property',
  equipmentTypes: ['Home', 'Business', 'Not sure'] as string[],
  messagePlaceholder: 'For example: what you need done, and anything we should know before we call.',
  photosHint: 'Up to {max} photos of the job. We shrink them and remove location data before sending.',
  sentText: 'The team will get back to you. If it is urgent, phone {phone}.',
  greeting: 'Hello Example Trade Services,',
  foundLabel: 'How I found Example Trade Services',
  /* "How did you find us?" is optional. The answer only appears in the email the visitor sends;
     nothing is stored or tracked. Choices marked `detail` show a short follow-up box. */
  sources: [
    { label: 'Google search' },
    { label: 'Google Maps' },
    { label: 'AI assistant or AI search answer', detail: 'Which one? (optional)', hint: 'e.g. ChatGPT, Google AI, Gemini, Copilot, Claude' },
    { label: 'Recommended by someone', detail: 'Who recommended us? (optional)' },
    { label: 'Facebook or other social media' },
    { label: 'Online directory', detail: 'Which directory? (optional)' },
    { label: 'Other', detail: 'Please tell us (optional)' },
  ] as { label: string; detail?: string; hint?: string }[],
};
