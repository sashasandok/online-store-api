/* eslint-disable @typescript-eslint/no-namespace */

import type { IUser } from './users'

declare global {
  namespace Express {
    interface Request {
      user?: IUser
    }
  }
}

export type { IUser }
