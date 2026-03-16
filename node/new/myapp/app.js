var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
var corsOptionsDelegate = function (req, callback) {
 var corsOptions= { origin: true };
 callback(null, corsOptions);
}
;

 

// ket noi database mongo
// cài đặt mongoose => thư viện kết nối mb với nodejs

var mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/webgiay")
.then(()=> console.log("thanh cong"))
.catch((err)=> console.log("that bai" + err));


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var categoriesRouter = require('./routes/categories');
var productsRouter = require('./routes/products');
var brandsRouter = require('./routes/brands');
var cart_itemsRouter = require('./routes/cart_items');
var cartsRouter = require('./routes/carts');
var discountsRouter = require('./routes/discounts');
var order_itemsRouter = require('./routes/order_items');
var ordersRouter = require('./routes/orders');
var reviewsRouter = require('./routes/reviews');
var sizesRouter = require('./routes/sizes');



var billsRouter = require('./routes/bills');
const review = require('./models/review');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(cors(corsOptionsDelegate)); 

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/categories', categoriesRouter);
app.use('/products', productsRouter);
app.use('/brands', brandsRouter);
app.use('/cart_items', cart_itemsRouter);
app.use('/carts', cartsRouter);
app.use('/discounts', discountsRouter);
app.use('/order_items', order_itemsRouter);    
app.use('/orders', ordersRouter);
app.use('/reviews', reviewsRouter);
app.use('/sizes', sizesRouter);


app.use(express.static(path.join(__dirname, 'public')));



app.use('/bills', billsRouter);

app.get('/', function(req, res, next) {
  res.render('index', { title: 'Xin chào mọi người' });
});

app.get('/san-pham', function(req, res, next) {
  res.json({ "name": 'Bánh Oreo', "price": 1000 });
});


module.exports = app;

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});



