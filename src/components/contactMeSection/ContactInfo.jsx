import React from 'react';
import { HiOutlineMail } from 'react-icons/hi';
import { FiPhone } from 'react-icons/fi';
import { IoLocationOutline } from 'react-icons/io5';
import SingleInfo from './SingleInfo';

const ContactInfo = () => {
  return (
    <div className="flex flex-col gap-4 text-white">
      <SingleInfo text="abir.ghosh9749@gmail.com" Image={HiOutlineMail} />
      <SingleInfo text="+91 9749758281" Image={FiPhone} />
      <SingleInfo text="Kolkata,West Bengal,India" Image={IoLocationOutline} />
    </div>
  );
};

export default ContactInfo;
