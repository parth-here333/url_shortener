const {nanoid} = require("nanoid");
const { createUrl,
        getUrlByShortId , 
        incrementClicks , 
        getAnalyticsByCode , 
        getAllUrls,
        addVisit,    
        getVisitHistory,
        getUrlsByUserId
    }= require("../model/urlModel");

async function generateNewShortURL(req,res){

    const body = req.body;

    if(!body.redirectUrl){
        return res.status(400).json({
            error:"URL is required"
        });
    }

    const shortId = body.alias || nanoid(8);

    const existing = await getUrlByShortId(shortId);

    if(existing){
        return res.status(400).json({
            error:"Alias already exists"
        });
    }

    await createUrl(
        shortId,
        body.redirectUrl,
        body.expiresAt,
        req.session.user.id
    );
    const urls = await getAllUrls();
    return res.render("dashboard",{
        shortUrl: shortId,
        urls
    });
}

async function getshortid (req,res){
    const { shortid } = req.params;

    const url = await getUrlByShortId(shortid);

    if(!url){
        return res.status(404).json({
            error:"URL not found"
        });
    }

    if(
        url.expires_at &&
        new Date(url.expires_at) < new Date()
    ){
        return res.status(410).send("Link Expired");
    }

    await incrementClicks(shortid);
    await addVisit(shortid);

    return res.redirect(url.long_url);
}

async function getAnalytics(req,res){
    const { shortCode } = req.params;

    const result = await getAnalyticsByCode(shortCode);

    return res.json(result);
}

async function renderHome(req, res) {
    const urls =await getAllUrls();
    return res.render("home");
}

async function dashboard(req,res){

    const urls =
        await getUrlsByUserId(
            req.session.user.id
        );

    return res.render(
        "dashboard",
        {
            urls,
            user: req.session.user
        }
    );
}

module.exports = {
    generateNewShortURL,
    getshortid ,
    getAnalytics,
    renderHome ,
    dashboard
};