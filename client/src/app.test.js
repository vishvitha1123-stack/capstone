import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

import { MemoryRouter } from 'react-router-dom'


describe('app copyright testing',()=>{

  it('check footer tag', () => {

    render(
    <MemoryRouter>
    <App />


    </MemoryRouter>
    
    )

    const footer = document.querySelector('footer')

expect(footer).not.toBeNull()

  })
  })