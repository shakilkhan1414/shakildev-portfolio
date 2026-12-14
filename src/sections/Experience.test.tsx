import { render, screen } from '@testing-library/react'
import { certifications, experience } from '../content'
import { Experience } from './Experience'

it('lists the three jobs with periods, the degree with CGPA, and four certifications', () => {
  render(<Experience />)
  for (const j of experience) {
    expect(screen.getByRole('heading', { level: 3, name: new RegExp(j.title) })).toBeInTheDocument()
    expect(screen.getByText(j.period)).toBeInTheDocument()
  }
  expect(screen.getByText('BSc in Computer Science & Engineering')).toBeInTheDocument()
  expect(screen.getByText(/3\.63/)).toBeInTheDocument()
  for (const c of certifications) expect(screen.getByText(c.title)).toBeInTheDocument()
})
