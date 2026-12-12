import Reveal from '../../components/ui/Reveal'

// Smaller heading used for each part of the project case study.
export default function SubHeading({ title, description }) {
  return (
    <Reveal className="max-w-2xl">
      <h3 className="text-2xl font-semibold sm:text-3xl">{title}</h3>
      {description && <p className="mt-2 text-muted">{description}</p>}
    </Reveal>
  )
}
