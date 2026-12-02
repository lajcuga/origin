const express = require('express');
const db = require('../db/connection');
const users = db.get('users');
const employees = db.get('employees');
const router = express.Router();

// ✅ 新增用户（测试数据）
router.post('/', async (req, res, next) => {
    try {
        const newUser = await users.insert(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        next(error);
    }
});

// 获取所有不重复job
router.get('/jobs/all', async (req, res, next) => {
    try {
        const empJobs = await employees.distinct('job');
        const userJobs = await users.distinct('job');
        const allJobs = [...new Set([...empJobs, ...userJobs])];
        res.json({ jobs: allJobs });
    } catch (error) {
        next(error);
    }
});

// 按username查询单个用户
router.get('/username/:username', async (req, res, next) => {
    try {
        const { username } = req.params;
        const user = await users.findOne({ username });
        if (!user) {
            res.status(404);
            return next(new Error('User does not exist'));
        }
        res.json(user);
    } catch (error) {
        next(error);
    }
});

// 获取全部用户 + serialId范围查询（from / to 为query参数）
router.get('/', async (req, res, next) => {
    try {
        const { from, to } = req.query;
        const filter = {};

        if(from || to){
            filter.serialId = {};
            if(from) filter.serialId.$gte = Number(from);
            if(to) filter.serialId.$lte = Number(to);
        }

        const result = await users.find(filter);
        res.json(result);
    } catch (error) {
        next(error);
    }
});

// 按自动生成的_id查询单条
router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await users.findOne({ _id: id });
        if (!user) {
            res.status(404);
            return next(new Error('User does not exist'));
        }
        res.json(user);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
