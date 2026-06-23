const express = require("express");
const { generateNewShortURL, getshortid,getAnalytics, renderHome, dashboard} = require("../controllers/urlController")
const router = express.Router();
const auth = require("../middlewares/auth");
const jwtAuth = require("../middlewares/jwtAuth");
router.post("/",auth,generateNewShortURL);

router.get('/analytics/:shortCode', getAnalytics);

router.get('/', renderHome);


router.get(
    "/dashboard",
    auth,
    dashboard
);

router.get(
    "/jwt-profile",
    jwtAuth,
    (req,res)=>{
        res.json(req.user);
    }
);

router.get("/:shortid",getshortid);

module.exports = router;