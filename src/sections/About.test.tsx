import { render, screen } from '@testing-library/react'
import { About } from './About'

it('tells the story with the CV facts and links the CV', () => {
  render(<About />)
  expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument()
  expect(screen.getByText(/300K\+ active users/)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /download cv/i })).toHaveAttribute('href', '/cv/MD_Shakil_Khan_CV.pdf')
  expect(screen.getByRole('img', { name: /md shakil khan/i })).toBeInTheDocument()
})
