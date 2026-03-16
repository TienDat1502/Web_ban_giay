var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});
// get localhost:3000/bills/:id => getBillById => detail bill
// get localhost:3000/bills/user/:userID => getBillsByUserID
// post localhost:3000/bills/ => createBill +detail
// patch localhost:3000/bills/orderstatus/:status => updateOrderStatus
// patch localhost:3000/bills/paymentstatus/:status => updatePaymentStatus


// Thống kê doanh thu theo ngày tháng năm
// get localhost:3000/bills/revenue/:time/:value => getRevenueByTime
// Thống kê doanh thu mốc thời gian
// get localhost:3000/bills/revenue/range/:start/:end => getRevenueByPeriod
// Thống kê doanh số
// get localhost:3000/bills/sales/:time/:value => getSalesByTime
module.exports = router;
