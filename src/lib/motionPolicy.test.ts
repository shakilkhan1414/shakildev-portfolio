import { media } from '../test/setup'
import { motionPolicy } from './motionPolicy'

it('turns off transform animations on touch devices (fades stay), so iOS does not pull the page into huge layers', () => {
  expect(motionPolicy(window)).toBe('always')
})

it('keeps full motion on mouse/trackpad devices, still honouring the reduced-motion setting', () => {
  media.finePointer = true
  expect(motionPolicy(window)).toBe('user')
})

it('uses the normal setting while prerendering on the server', () => {
  expect(motionPolicy(null)).toBe('user')
})
