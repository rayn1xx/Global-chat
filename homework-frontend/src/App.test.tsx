import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { makeStore } from './app/store'
import * as CounterModule from './features/counter/Counter'

function getCounterComponent() {
  const C = (CounterModule as any).default ?? (CounterModule as any).Counter
  if (!C) {
    throw new Error(
      'Не найден экспорт Counter: добавь либо `export default Counter`, либо `export function Counter()` в ./features/counter/Counter.tsx'
    )
  }
  return C as React.ComponentType
}

function renderWithStore(ui: React.ReactElement) {
  const store = makeStore()
  return {
    user: userEvent.setup(),
    ...render(<Provider store={store}>{ui}</Provider>),
  }
}

describe('Counter demo (RTK template)', () => {
  it('добавляет введённое число при клике на Add Amount', async () => {
    const Counter = getCounterComponent()
    const { user } = renderWithStore(<Counter />)
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('0')
    const input = screen.getByLabelText(/set increment amount/i)
    await user.clear(input)
    await user.type(input, '2')
    await user.click(screen.getByRole('button', { name: /add amount/i }))
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('2')
  })

  it('добавляет введённое число асинхронно при клике на Add Async', async () => {
    const Counter = getCounterComponent()
    const { user } = renderWithStore(<Counter />)
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('0')
    const input = screen.getByLabelText(/set increment amount/i)
    await user.clear(input)
    await user.type(input, '2')
    await user.click(screen.getByRole('button', { name: /add async/i }))
    await waitFor(() => {
      expect(screen.getByLabelText(/count/i)).toHaveTextContent('2')
    })
  })

  it('добавляет число только если текущее значение нечётное при клике на Add If Odd', async () => {
    const Counter = getCounterComponent()
    const { user } = renderWithStore(<Counter />)
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('0')
    await user.click(screen.getByRole('button', { name: /add if odd/i }))
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('0')
    const input = screen.getByLabelText(/set increment amount/i)
    await user.clear(input)
    await user.type(input, '1')
    await user.click(screen.getByRole('button', { name: /add amount/i }))
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('1')
    await user.click(screen.getByRole('button', { name: /add if odd/i }))
    expect(screen.getByLabelText(/count/i)).toHaveTextContent('2')
  })
})
