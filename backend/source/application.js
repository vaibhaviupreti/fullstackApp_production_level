import express from 'express' //SyntaxError: Cannot use import statement outside a module
import { movies } from '../data/movies.js' // import movies data
import { formatResponse } from '../utils/formatResponse.js' // used to format all reponses in similer way

const application = express() //make a variable from express
application.use(express.json())
// '/' is for home, now its just returning "Welcome Home" message
application.get('/', (_, response) => {
  response.json(formatResponse(200, 'Welcome Home!')) //sending response: Server is ready
})

// getting some data : list of movies
application.get('/api/movies', (_, response) => {
  response.json({ ...formatResponse(200, 'All avalible movies!'), movies })
})

// create & add new movie to the list
application.post('/api/movies', (request, response) => {
  const { title, director, description } = request.body
  movies.push({ id: movies.length + 1, title, director, description })
  response.json(formatResponse(201, `New movie: "${title}", been added!`))
})

export default application
