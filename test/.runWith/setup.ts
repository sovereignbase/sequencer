import { afterAll, afterEach } from 'vitest'
import { checkSanitizers } from './check.ts'

afterEach(checkSanitizers)
afterAll(checkSanitizers)
