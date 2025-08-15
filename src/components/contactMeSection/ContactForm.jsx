import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(null); // null for no message

  const form = useRef();

  const handleName = (e) => setName(e.target.value);
  const handleEmail = (e) => setEmail(e.target.value);
  const handleMessage = (e) => setMessage(e.target.value);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_arluscf',
        'template_kdar5rh',
        form.current,
        {
          publicKey: 'FBsOhEj0vlvl7KzgQ',
        }
      )
      .then(
        () => {
          setSuccess('✅ Message sent successfully!');
          form.current.reset();
          setName('');
          setEmail('');
          setMessage('');
        },
        (error) => {
          setSuccess('❌ Failed to send message. Please try again later.');
          console.error('EmailJS Error:', error);
        }
      );
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
        <input
          type="text"
          name="from_name"
          placeholder="Your Name"
          required
          value={name}
          onChange={handleName}
          className="h-12 rounded-lg bg-green-300 px-4 text-black"
        />
        <input
          type="email"
          name="from_email"
          placeholder="Your Email"
          required
          value={email}
          onChange={handleEmail}
          className="h-12 rounded-lg bg-green-300 px-4 text-black"
        />
        <textarea
          name="message"
          placeholder="Message"
          rows="6"
          required
          value={message}
          onChange={handleMessage}
          className="rounded-lg bg-green-300 p-4 text-black"
        ></textarea>
        <button
          type="submit"
          className="w-full rounded-lg text-white h-12 font-bold text-xl hover:bg-cyan-600 bg-cyan-400 transition-all duration-300"
        >
          Send
        </button>
      </form>

      {success && (
        <p className="mt-4 text-center text-lg font-medium text-cyan-700">
          {success}
        </p>
      )}
    </div>
  );
};

export default ContactForm;
