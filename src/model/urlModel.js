const pool = require('../config/db');

async function createUrl(shortId, redirectUrl, expiresAt ,userId) {
    await pool.query(
        `INSERT INTO urls(short_code, long_url, expires_at ,user_id)
         VALUES($1, $2, $3 ,$4)`,
        [shortId, redirectUrl, expiresAt ,userId || null]
    );
}
async function getUrlByShortId(shortId){
    const result = await pool.query(
        `SELECT *
         FROM urls
         WHERE short_code = $1`,
        [shortId]
    );

    return result.rows[0];
}

async function getAnalyticsByCode(shortCode){
    const result = await pool.query(
        `SELECT short_code,
                long_url,
                clicks,
                created_at
         FROM urls
         WHERE short_code = $1`,
        [shortCode]
    );

    return result.rows[0];
}

async function incrementClicks(shortCode) {
    await pool.query(
        `UPDATE urls
         SET clicks = clicks + 1
         WHERE short_code = $1`,
        [shortCode]
    );
}

async function getAllUrls() {
    const result = await pool.query(
        `SELECT *
         FROM urls
         ORDER BY created_at DESC`
    );

    return result.rows;
}

async function addVisit(shortCode) {
    await pool.query(
        `INSERT INTO visits(short_code)
         VALUES($1)`,
        [shortCode]
    );
}

async function getVisitHistory(shortCode) {
    const result = await pool.query(
        `SELECT *
         FROM visits
         WHERE short_code = $1
         ORDER BY visited_at DESC`,
        [shortCode]
    );

    return result.rows;
}

async function getUrlsByUserId(userId){

    const result = await pool.query(
        `
        SELECT *
        FROM urls
        WHERE user_id = $1
        ORDER BY created_at DESC
        `,
        [userId]
    );

    return result.rows;
}

module.exports = {
    createUrl,
    getUrlByShortId,
    incrementClicks,
    getAnalyticsByCode,
    getAllUrls,
    addVisit,
    getVisitHistory,
    getUrlsByUserId
};