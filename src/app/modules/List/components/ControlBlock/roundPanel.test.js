/* eslint-env jest */
import { mountRoundCalls } from './roundPanel'

const tick = () => new Promise((resolve) => setTimeout(resolve, 0))

let stop
afterEach(() => {
    stop?.()
    document.body.replaceChildren()
})
function mount(row, delay) {
    const dock = document.createElement('div')
    document.body.append(dock)
    const api = jest.fn(async (_, config) => {
        const action = config.data?.action
        if (action === 'line') return { calls: [], ts: Date.now() / 1000 }
        if (action === 'history')
            return { history: [{ source: 'manual', time: '12:00', actor: 'Operator', text: 'Table change' }] }
        if (action === 'retry') {
            Object.assign(row, { attempts: 1, waiting: true, retryAt: Math.floor(Date.now() / 1000) + delay * 60 })
            return { decision: { state: 'retry', minutes: delay, at: row.retryAt } }
        }
        if (action === 'missedAgain') {
            Object.assign(row, { attempts: 2, waiting: false, retryAt: null })
            return { decision: { state: 'unreached' } }
        }
        return { queue: row ? [{ ...row }] : [] }
    })
    stop = mountRoundCalls(dock, api, jest.fn())
    const dom = dock.firstChild.shadowRoot
    return (selector) => dom.querySelector(selector)
}

test('the notification bell, booking queue and journal actions open separate views', async () => {
    const get = mount()
    await tick()
    get('#bell').click()
    expect(get('#notifications').hidden).toBe(false)
    expect(get('main').hidden).toBe(true)
    get('#toggle').click()
    expect(get('#notifications').hidden).toBe(true)
    expect(get('main').hidden).toBe(false)
    window.dispatchEvent(new Event('round:history'))
    await tick()
    expect(get('#history').textContent).toContain('Table change')
    window.dispatchEvent(new Event('round:line'))
    expect(get('#tele').hidden).toBe(false)
    stop()
    expect(get('section').isConnected).toBe(false)
    stop = null
})

test.each([10, 15])('show %i minutes from the server, require an explicit decision after two misses', async (delay) => {
    const row = {
        seat: 6,
        id: 42,
        day: '2026-12-29',
        guests: 2,
        starts: 1080,
        minutes: 120,
        seatLimit: 4,
        phone: '',
        name: 'Test',
        canWait: true,
    }
    const get = mount(row, delay)
    await tick()
    get('#toggle').click()
    get('.retry').click()
    await tick()
    expect(get('#toast').textContent).toContain(delay + ' мин')
    expect(get('.retry')).toBeNull()
    row.waiting = false
    window.dispatchEvent(new Event('pageshow'))
    await tick()
    get('.retry').click()
    await tick()
    expect(get('.retry')).toBeNull()
    expect(get('footer').textContent).toContain('Аннулировать')
    expect(get('footer').textContent).toContain('Подтвердить')
})
