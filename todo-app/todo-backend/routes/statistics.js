const express = require('express')
const redis = require('../redis')

const router = express.Router()

router.get('/', async (_,res) => {
    const addedTodos = await redis.get('added_todos')

    res.send({
        added_todos: Number(addedTodos || 0)
    })
})

module.exports = router 