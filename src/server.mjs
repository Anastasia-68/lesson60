
import express from 'express'
const PORT = 3000
const app = express()
const users = new Map()
const articles = new Map()


app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.get('/', (req, res) => {
  res.status(200).send('Get root route')
})

app.get('/users', (req, res) => {
  const allUsers = Array.from(users.entries()).map(([id, user]) => ({ id, ...user }))
  res.status(200).json(allUsers)
})

app.post('/users', (req, res) => {
  if (!req.body.name || req.body.name.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  const userId = Date.now().toString()
  users.set(userId, { name: req.body.name })

  res.status(201).json({ id: userId, name: req.body.name })
})

app.get('/users/:userId', (req, res) => {
  if (!users.has(req.params.userId)) {
    return res.status(404).send('Not Found')
  }

  const user = users.get(req.params.userId)
  res.status(200).json({ id: req.params.userId, ...user })
})

app.put('/users/:userId', (req, res) => {
  if (!users.has(req.params.userId)) {
    return res.status(404).send('Not Found')
  }

  if (!req.body.name || req.body.name.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  users.set(req.params.userId, { name: req.body.name })

  res.status(200).json({ id: req.params.userId, name: req.body.name })
})

app.delete('/users/:userId', (req, res) => {
  if (!users.has(req.params.userId)) {
    return res.status(404).send('Not Found')
  }

  users.delete(req.params.userId)

  res.status(204).send()
})

app.get('/articles', (req, res) => {
  const allArticles = Array.from(articles.entries()).map(([id, article]) => ({ id, ...article }))
  res.status(200).json(allArticles)
})

app.post('/articles', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  const articleId = Date.now().toString()
  articles.set(articleId, { title: req.body.title })

  res.status(201).json({ id: articleId, title: req.body.title })
})

app.get('/articles/:articleId', (req, res) => {
  if (!articles.has(req.params.articleId)) {
    return res.status(404).send('Not Found')
  }

  const article = articles.get(req.params.articleId)
  res.status(200).json({ id: req.params.articleId, ...article })
})

app.put('/articles/:articleId', (req, res) => {
  if (!articles.has(req.params.articleId)) {
    return res.status(404).send('Not Found')
  }

  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).send('Bad Request')
  }

  articles.set(req.params.articleId, { title: req.body.title })

  res.status(200).json({ id: req.params.articleId, title: req.body.title })
})

app.delete('/articles/:articleId', (req, res) => {
  if (!articles.has(req.params.articleId)) {
    return res.status(404).send('Not Found')
  }

  articles.delete(req.params.articleId)

  res.status(204).send()
})

app.use((req, res) => {
  res.status(404).send('Not Found')
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Internal Server Error')
})

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

export { server, app }
