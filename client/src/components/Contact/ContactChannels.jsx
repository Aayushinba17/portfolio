import React from 'react';
import { CONTACT } from '../../constants/data';
import Icon from '../common/Icon';

export default function ContactChannels() {
  return (
    <div className="contact-channels">
      {CONTACT.channels.slice(0, 3).map(({ id, href, icon, display }) => (
        <a key={id} href={href} target={id === 'email' ? undefined : '_blank'} rel="noreferrer">
          <Icon name={icon} size={18} /> {display}
        </a>
      ))}
    </div>
  );
}
