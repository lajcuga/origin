const express = require('express');

require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });

const morgan = require('morgan');
const helmet = require('helmet');
const bodyParser = require('body-parser');
const { notFound, errorHandler } = require('./middlewares');
// 引入新增的请求时间中间件
const addRequestTime = require('./middlewares/requestTime');

const app = express();
 
app.use(helmet());
app.use(morgan('dev'));
app.use(bodyParser.json());
// 全局挂载时间中间件（必须放在路由注册之前）
app.use(addRequestTime);

const employees = require('./routes/employees');
// 引入新增的用户路由
const users = require('./routes/users');

app.use('/api/employees', employees);
app.use('/api/users', users);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
