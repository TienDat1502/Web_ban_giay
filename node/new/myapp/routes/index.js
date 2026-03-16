var express = require('express');
var router = express.Router();

/* GET home page. */
// localhost:3000/
router.get('/', function(req, res, next) {
  // res.render('index', { title: 'Express' });
  let sv= [
    {ma: 1, ten: 'Nguyen Van A', tuoi: 20},
    {ma: 2, ten: 'Tran Thi B', tuoi: 21},
    {ma: 3, ten: 'Le Van C', tuoi: 22}
  ]
  res.json(sv);
});

// localhost:3000/abc
router.get('/abc', function(req, res, next) {
  // req: parameter, query, body, header, cookies
  let a = 5;
  let b = 10;
  res.json({ketqua: a + b});
});
// localhost:3000/sum/5/10 => parameter
router.get('/sum/:a/:b', function(req, res, next) {
  // req: parameter, query, body, header, cookies
  // c2
  // let a = parseInt(req.params.a);
  // let b = parseInt(req.params.b);
  //c2
  let{a, b} = req.params;
  res.json({ketqua: Number(a) + Number(b)});
})
// localhost:3000/multi?a=5&b=10 => query
router.get('/multi', function(req, res, next) {
  //req.query
  let{a, b} = req.query;
  res.json({ketqua: Number(a) * Number(b)});
});


// fetch('http://localhost:3000/detail?id=1',{
//   method: 'GET',
//   headers: {
//     'Content-Type': 'application/json',
//     'auth':'Bearer xyz'

//   }
//   body: JSON.stringify({}) // cho POST, PUT
//   name: 'Nguyen Van A' // cho GET
// });

module.exports = router;