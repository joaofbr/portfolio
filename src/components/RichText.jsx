import { Link } from '../lib/router'

export function KeepHyphens({ text }) {
  return text
    .split(/(\S*\w-\w\S*)/)
    .map((part, index) =>
      index % 2 === 1 ? (
        <span key={index} className="nowrap">
          {part}
        </span>
      ) : (
        part
      ),
    )
}

export default function RichText({ parts }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return <KeepHyphens key={index} text={part} />
    return (
      <Link key={index} to={part.to} className="inline-link">
        <span className="inline-link__text">{part.text}</span>
      </Link>
    )
  })
}
