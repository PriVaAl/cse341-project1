const router = require('express').Router();
router.get('/',(req,res) => {
    // #swagger.tags=['Hello World!']
    res.send('Hello World!!');
});

router.use('/contacts', require('./contacts'));
router.use('/api-docs', require('./swagger'));

module.exports = router;