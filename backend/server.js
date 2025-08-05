import { env } from './configurations/env.js' // important server configuration from env
import application from './source/application.js' // importing the application to run the server
import { formatResponse } from './utils/formatResponse.js' // used to format all reponses in similer way

// check wheather backend is working or not
application.get('/health-check', (_, response) => {
  response.json(formatResponse(200, 'Server is running safly!'))
})

// Handle 404 for all other routes
application.all('*', (_, res) => {
  res.status(404).json(formatResponse(404, 'Route not found'))
})

// running server using giving PORT
application.listen(env.PORT, () => {
  console.log(`Serving at http://${env.HOST}:${env.PORT}`)
})
