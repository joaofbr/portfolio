import { SiGithub, SiInstagram, SiWhatsapp } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { contact, profile, socials } from '../data/site'
import useTitle from '../lib/useTitle'
import ExternalLink from '../components/ui/ExternalLink'
import { KeepHyphens } from '../components/RichText'

const ICONS = { github: SiGithub, linkedin: FaLinkedin, instagram: SiInstagram }

const CHANNELS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/${profile.whatsapp}`,
    detail: `${profile.whatsappLabel} · resposta mais rápida`,
    Icon: SiWhatsapp,
  },
  ...socials.map((social) => ({
    id: social.id,
    label: social.label,
    href: social.href,
    detail: social.handle,
    Icon: ICONS[social.id],
  })),
]

export default function Contact() {
  useTitle('Contato')

  return (
    <div className="container contact">
      <h1 className="display">{contact.title}</h1>
      <p className="lead contact__lead">
        <KeepHyphens text={contact.lead} />
      </p>

      <a className="contact__email" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>

      <ul className="channels">
        {CHANNELS.map(({ id, label, href, detail, Icon }) => (
          <li key={id} className="channel">
            <Icon className="channel__icon" aria-hidden="true" />
            <ExternalLink href={href}>{label}</ExternalLink>
            <span className="channel__detail">{detail}</span>
          </li>
        ))}
      </ul>

      <p className="contact__city">{profile.city}</p>
    </div>
  )
}
