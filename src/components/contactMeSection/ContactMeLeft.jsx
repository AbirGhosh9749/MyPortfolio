import React from 'react';
import ContactForm from './ContactForm';

const ContactMeLeft = () => {
  return (
    <div className="text-left">
      <h2 className="text-orange-500 text-3xl font-bold mb-3">Get In Touch</h2>
      <p className="text-white text-base sm:text-lg leading-relaxed mb-6">
        Feel free to reach out if you’d like to collaborate,
        <br />
        you are just a few clicks away!
      </p>
      <ContactForm />
    </div>
  );
};

export default ContactMeLeft;
