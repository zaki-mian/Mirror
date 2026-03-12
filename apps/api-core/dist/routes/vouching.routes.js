"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const vouching_controller_1 = require("../controllers/vouching.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post('/', auth_middleware_1.authenticateToken, vouching_controller_1.vouchForUser);
router.get('/graph', auth_middleware_1.authenticateToken, vouching_controller_1.getNetworkGraph);
exports.default = router;
