import Container from '../components/ui/Container.jsx'
import Button from '../components/ui/Button.jsx'

// Temporary stand-in. Each page gets replaced in its own phase.
export default function Placeholder({ title, phase }) {
  return (
    <Container className="py-24">
      <h1 className="text-4xl sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-ink-soft">This page is built in {phase} of the rollout.</p>
      <Button to="/" variant="secondary" className="mt-8">Back to home</Button>
    </Container>
  )
}
