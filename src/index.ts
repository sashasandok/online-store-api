import app from './app'
import { env } from './config/env'
import { connect } from './database'

const port = env.PORT

const start = async () => {
  await connect(env.MONGODB_URI)

  app.listen(port, () => {
    console.log(`API listening on http://localhost:${port}`)
  })
}

start()
