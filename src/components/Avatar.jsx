import { profile } from '../data/site'

export default function Avatar() {
  if (profile.photo) {
    return <img className="avatar" src={profile.photo} alt="" width="44" height="44" />
  }

  return (
    <span className="avatar avatar--initials" aria-hidden="true">
      {profile.initials}
    </span>
  )
}
